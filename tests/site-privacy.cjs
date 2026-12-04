const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
const mod = { exports: {} };
new Function("module", "exports", ts.transpileModule(fs.readFileSync("app/lib/site-privacy.ts", "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText)(mod, mod.exports);
const { parsePrivacyChoice, encodePrivacyChoice, measuredPath, showPrivacyControls } = mod.exports;

test("optional measurement has no default and preferences expire", () => {
  assert.equal(parsePrivacyChoice(null, 0), null);
  assert.equal(parsePrivacyChoice("{}", 0), null);
  assert.equal(parsePrivacyChoice(JSON.stringify({choice:"allow", expires:"500"}), 0), null);
  assert.equal(parsePrivacyChoice(encodePrivacyChoice("essential", 10), 11), "essential");
  assert.equal(parsePrivacyChoice(encodePrivacyChoice("allow", 10), 11), "allow");
  assert.equal(parsePrivacyChoice(encodePrivacyChoice("allow", 10), 184 * 86400000), null);
});
test("only known public page paths may be measured, dropping search and hash", () => {
  assert.equal(measuredPath("https://www.polarpaw.online/etsa?source=ref#about"), "/etsa");
  assert.equal(measuredPath("/flagships/blueprint?ref=test"), "/flagships/blueprint");
  for (const path of ["/etsa/pilot", "/etsa/assessment", "/welcome", "/portal", "/dashboard", "/command-center", "/intake/start", "/checkout/complete", "/privacy-requests", "https://example.org/etsa"]) {
    assert.equal(measuredPath(path), null, path);
  }
  assert.equal(showPrivacyControls("/cookies"), true);
  assert.equal(showPrivacyControls("/etsa/pilot"), false);
});
