import { describe, expect, it } from "vitest";
import { mayEnterDuringMaintenance, resolveMaintenanceView } from "@/lib/maintenance";

// Wartungsmodus: Besucher sehen den Wartungsbildschirm, angemeldete Verwalter der Site sehen die Seite.

const SITE = "00000000-0000-0000-0000-000000000001";
const OTHER = "659f5945-8871-44e8-aa5d-737a2d1b07fe";
const closed = { maintenance: true, bypassRoute: false, reviewHost: false, authPending: false, mayEnter: false };

describe("Wartungsmodus", () => {
  it("zeigt Besuchern den Wartungsbildschirm", () => {
    expect(resolveMaintenanceView(closed)).toBe("maintenance");
  });

  it("lässt angemeldete Verwalter auf die öffentliche Seite", () => {
    expect(resolveMaintenanceView({ ...closed, mayEnter: true })).toBe("site");
    // Auch während die Anmeldung im Hintergrund erneuert wird, bleibt die Seite stehen.
    expect(resolveMaintenanceView({ ...closed, mayEnter: true, authPending: true })).toBe("site");
  });

  it("zeigt weder Seite noch Wartungsbildschirm, solange die Anmeldung geprüft wird", () => {
    expect(resolveMaintenanceView({ ...closed, authPending: true })).toBe("wait");
  });

  it("sperrt nichts ohne Wartungsmodus, in der Verwaltung, auf der Vorschau und lokal", () => {
    expect(resolveMaintenanceView({ ...closed, maintenance: false })).toBe("site");
    expect(resolveMaintenanceView({ ...closed, bypassRoute: true })).toBe("site");
    expect(resolveMaintenanceView({ ...closed, reviewHost: true })).toBe("site");
    expect(resolveMaintenanceView({ ...closed, reviewHost: true, authPending: true })).toBe("site");
  });

  it("lässt nur Plattform-Admins und Personen mit einer Rolle für genau diese Site hinein", () => {
    expect(mayEnterDuringMaintenance({ isGlobalAdmin: true, siteRoles: [], activeSiteId: SITE })).toBe(true);
    expect(mayEnterDuringMaintenance({ isGlobalAdmin: false, siteRoles: [{ siteId: SITE }], activeSiteId: SITE })).toBe(true);
    expect(mayEnterDuringMaintenance({ isGlobalAdmin: false, siteRoles: [{ siteId: OTHER }], activeSiteId: SITE })).toBe(false);
    expect(mayEnterDuringMaintenance({ isGlobalAdmin: false, siteRoles: [], activeSiteId: SITE })).toBe(false);
    expect(mayEnterDuringMaintenance({ isGlobalAdmin: false, siteRoles: [{ siteId: SITE }], activeSiteId: null })).toBe(false);
  });
});
