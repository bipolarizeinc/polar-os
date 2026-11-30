export type PersistedIntakeReceipt = { persisted: true; extractionId: string };

export function isPersistedIntakeReceipt(value: unknown): value is PersistedIntakeReceipt {
  return typeof value === "object" && value !== null
    && "persisted" in value && value.persisted === true
    && "extractionId" in value && typeof value.extractionId === "string"
    && value.extractionId.trim().length > 0;
}

export function intakeReceiptStatus(status: number, value: unknown) {
  if (status >= 200 && status < 300 && isPersistedIntakeReceipt(value)) return "received";
  if (status === 400) return "invalid";
  if (status >= 200 && status < 300 && typeof value === "object" && value !== null
    && "persisted" in value && value.persisted === false) return "not-sent";
  return "unconfirmed";
}
