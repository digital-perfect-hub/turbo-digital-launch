// Wartungsmodus: wer die öffentliche Seite trotzdem sieht.
// Die Sperre gilt für Besucher. Wer angemeldet ist und die Website verwalten darf (Plattform-Admin oder eine Rolle für genau
// diese Site), sieht die Seite weiter, damit sie sich im Wartungsmodus prüfen lässt. Solange die Anmeldung noch geprüft wird,
// wird weder die Seite noch der Wartungsbildschirm gezeigt: Besucher sollen die Seite nie kurz sehen, Admins nicht kurz den
// Wartungsbildschirm.

export type MaintenanceView = "site" | "maintenance" | "wait";

export const mayEnterDuringMaintenance = (access: {
  isGlobalAdmin: boolean;
  siteRoles: ReadonlyArray<{ siteId: string }>;
  activeSiteId?: string | null;
}): boolean => access.isGlobalAdmin || (Boolean(access.activeSiteId) && access.siteRoles.some((entry) => entry.siteId === access.activeSiteId));

export const resolveMaintenanceView = (state: {
  /** Der Wartungsmodus ist in den Einstellungen der Site eingeschaltet. */
  maintenance: boolean;
  /** Verwaltung, Anmeldung und Passwort setzen bleiben immer erreichbar. */
  bypassRoute: boolean;
  /** Geschützte Vorschau und lokaler Rechner. */
  reviewHost: boolean;
  /** Die Anmeldung dieser Person ist noch nicht fertig geprüft. */
  authPending: boolean;
  mayEnter: boolean;
}): MaintenanceView => {
  if (!state.maintenance || state.bypassRoute || state.reviewHost) return "site";
  if (state.mayEnter) return "site";
  return state.authPending ? "wait" : "maintenance";
};
