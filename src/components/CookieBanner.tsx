import { useEffect, useMemo, useState } from "react";
import { Settings2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import CookieSettingsDialog from "@/components/CookieSettingsDialog";
import {
  COOKIE_CONSENT_EVENT,
  COOKIE_SETTINGS_OPEN_EVENT,
  createConsentState,
  readCookieConsent,
  type CookieConsentState,
  writeCookieConsent,
} from "@/lib/cookie-consent";

const CookieBanner = () => {
  const [consent, setConsent] = useState<CookieConsentState | null>(() =>
    readCookieConsent(),
  );
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [draft, setDraft] = useState<
    Pick<CookieConsentState, "analytics" | "marketing">
  >({
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    const syncConsent = () => {
      const next = readCookieConsent();
      setConsent(next);
      setDraft({
        analytics: Boolean(next?.analytics),
        marketing: Boolean(next?.marketing),
      });
    };

    syncConsent();
    const handleOpenSettings = () => setSettingsOpen(true);

    window.addEventListener(COOKIE_CONSENT_EVENT, syncConsent as EventListener);
    window.addEventListener(
      COOKIE_SETTINGS_OPEN_EVENT,
      handleOpenSettings as EventListener,
    );
    window.addEventListener("storage", syncConsent);

    return () => {
      window.removeEventListener(
        COOKIE_CONSENT_EVENT,
        syncConsent as EventListener,
      );
      window.removeEventListener(
        COOKIE_SETTINGS_OPEN_EVENT,
        handleOpenSettings as EventListener,
      );
      window.removeEventListener("storage", syncConsent);
    };
  }, []);

  const showBanner = useMemo(() => !consent, [consent]);

  const saveConsent = (next: CookieConsentState) => {
    writeCookieConsent(next);
    setConsent(next);
    setDraft({ analytics: next.analytics, marketing: next.marketing });
    setSettingsOpen(false);
  };

  return (
    <>
      {showBanner ? (
        // Solange die Einstellungen offen sind, tritt der Hinweis zurück: Er liegt höher als der Dialog und verdeckte dort Schalter und
        // „Auswahl speichern“. Er bleibt eingehängt, damit der Fokus nach dem Schließen auf „Einstellungen“ zurückfindet.
        <div className={`pointer-events-none fixed inset-x-0 bottom-0 z-[90] px-4 pb-4 max-md:px-2.5 max-md:pb-[max(0.625rem,env(safe-area-inset-bottom))] md:px-6 md:pb-6${settingsOpen ? " hidden" : ""}`}>
          <div className="pointer-events-auto mx-auto max-w-6xl rounded-[2rem] border border-white/10 bg-[#0B1020]/95 p-5 text-white shadow-[0_38px_110px_-36px_rgba(0,0,0,0.72)] backdrop-blur-xl max-md:rounded-[1.25rem] max-md:border-white/20 max-md:p-3.5 md:p-6">
            <div className="flex flex-col gap-5 max-md:gap-2.5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <div className="mb-3 inline-flex items-center max-md:hidden gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/75">
                  <ShieldCheck size={14} className="text-[#FF4B2C]" />
                  Datenschutz & Consent
                </div>
                <h2 className="text-2xl font-black tracking-tight text-white max-md:text-[15px] max-md:font-bold max-md:leading-5 md:text-3xl">
                  Wir respektieren deine Entscheidung.
                </h2>
                <p className="mt-3 text-sm leading-7 text-white/72 max-md:mt-1 max-md:text-[13px] max-md:leading-[1.45] max-md:text-white/85 md:text-base">
                  Essenzielle Cookies halten die Seite stabil. Analyse- und
                  Marketing-Cookies werden erst nach aktiver Zustimmung geladen.{" "}
                  {/* Am Telefon steht der dritte Weg im Text, damit die beiden Entscheidungen gleich groß nebeneinander passen. */}
                  <button
                    type="button"
                    className="-my-3 rounded py-3 font-semibold text-white underline underline-offset-[3px] md:hidden"
                    onClick={() => setSettingsOpen(true)}
                  >
                    Einstellungen
                  </button>
                </p>
              </div>

              <div className="flex w-full flex-col gap-3 max-md:grid max-md:grid-cols-2 max-md:gap-2 lg:max-w-[260px] lg:items-stretch">
                <Button
                  className="w-full rounded-xl bg-[#FF4B2C] text-white hover:bg-[#E03A1E] max-md:h-11 max-md:px-2"
                  onClick={() =>
                    saveConsent(
                      createConsentState({ analytics: true, marketing: true }),
                    )
                  }
                >
                  Alle akzeptieren
                </Button>

                <div className="grid gap-3 max-md:contents sm:grid-cols-2 lg:grid-cols-1">
                  <Button
                    variant="outline"
                    className="w-full rounded-xl border-white/15 bg-transparent text-white hover:bg-white/10 hover:text-white max-md:hidden"
                    onClick={() => setSettingsOpen(true)}
                  >
                    <Settings2 size={16} className="mr-2" />
                    Einstellungen
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full rounded-xl border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white max-md:h-11 max-md:border-white/45 max-md:px-2"
                    onClick={() =>
                      saveConsent(
                        createConsentState({
                          analytics: false,
                          marketing: false,
                        }),
                      )
                    }
                  >
                    Nur essenzielle
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setSettingsOpen(true)}
          className="cookie-reopen fixed bottom-4 left-4 z-[30] hidden items-center gap-2 rounded-full border border-[color:var(--surface-card-border)] bg-[color:var(--surface-card)] px-4 py-2 text-xs font-semibold text-[color:var(--theme-text-main-hex)] shadow-[0_24px_60px_-34px_rgba(14,31,83,0.3)] md:inline-flex"
        >
          <Settings2 size={14} className="text-primary" />
          Cookie-Einstellungen
        </button>
      )}

      <CookieSettingsDialog
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
        draft={draft}
        onDraftChange={setDraft}
        onSave={() => saveConsent(createConsentState(draft))}
      />
    </>
  );
};

export default CookieBanner;
