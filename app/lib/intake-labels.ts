// Old inbound bookmarks keep their raw routing tags; display the current offer name.
export function intakeDisplayService(service: string) {
  return /^idea extraction session™?$/i.test(service.trim()) ? "Idea Extraction™" : service;
}
