import { useEffect, useLayoutEffect, useState, type CSSProperties, type FormEvent, type ReactNode, useRef } from "react";
import { Link, useLocation, useNavigationType } from "react-router-dom";
import { ArrowRight, ArrowUp, ArrowUpRight, CheckCircle2, FolderKanban, Layers, Mail, Menu, Phone, Search, X } from "lucide-react";
import SupportWidget from "@/components/support/SupportWidget";
import { supabase } from "@/integrations/supabase/client";
import { useGlobalTheme } from "@/hooks/useGlobalTheme";
import { defaultFooterContactItems, type FooterContactItem, useSiteSettings } from "@/hooks/useSiteSettings";
import { openCookieSettings } from "@/lib/cookie-consent";
import { useToast } from "@/hooks/use-toast";
import { useSiteContext } from "@/context/SiteContext";
import { isLegalPagePublishable, useLegalPage, withoutUnpublishedTerms } from "@/hooks/useLegalPages";
import { DEFAULT_SITE_ID } from "@/lib/site";
import { Reveal, StillContext, Tilt } from "./motion";
import { useOnScreen } from "./media";
import { CommandPalette, INTEREST_EVENT, MobileDock, scrollToId, takePendingInterest, usePaletteHotkey } from "./AppShell";
import { CREATORS, DIRECT_CONTACT, FOUNDER, INTERESTS, MENU_POSTER, NAV_LINKS, STUDIO_URL } from "./content";
import "@/styles/premium-home.css";
import "@/styles/premium-v5.css";

// Wo jemand auf einer Seite zuletzt war, je Eintrag im Verlauf: „Zurück“ führt wieder genau dorthin. Nur im Arbeitsspeicher.
const spots = new Map<string, number>();
const useSpot = () => {
  const { key, pathname } = useLocation();
  return `${key}${pathname}`;
};

/** Letzte Stelle dieser Seite, wenn jemand über „Zurück“ oder „Vor“ kommt, sonst undefined. */
const useReturnSpot = () => {
  const id = useSpot();
  const type = useNavigationType();
  const [spot] = useState(() => (type === "POP" ? spots.get(id) : undefined));
  return spot;
};
export const useReturning = () => useReturnSpot() !== undefined;

const NavLink = ({ href, label, onClick }: { href: string; label: string; onClick?: () => void }) => {
  const { pathname } = useLocation();
  const current = pathname === href;
  return (
    <Link to={href} className={current ? "is-active" : undefined} aria-current={current ? "page" : undefined} onClick={onClick}>
      {label}
    </Link>
  );
};

// Zeichen der Einträge im mobilen Menü; der Kontakt zeigt stattdessen das Bild des Gründers.
const MENU_ICONS: Record<string, typeof Layers> = { "/leistungen": Layers, "/projekte": FolderKanban };
const PremiumNav = ({ brand, onPalette }: { brand: string; onPalette: () => void }) => {
  const [scrolled, setScrolled] = useState((useReturnSpot() ?? 0) > 24);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className={`pm-nav${scrolled || open ? " is-solid" : ""}`}>
      <div className="pm-nav__inner">
        <Link to="/" className="pm-logo" aria-label={`${brand}, zur Startseite`} onClick={() => setOpen(false)}>
          {brand}
          <span className="pm-logo__dot">.</span>
        </Link>
        <nav className="pm-nav__links" aria-label="Hauptnavigation">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.href} href={link.href} label={link.label} />
          ))}
        </nav>
        <div className="pm-nav__actions">
          <button type="button" className="pm-nav__cmd" onClick={onPalette} aria-label="Befehlspalette öffnen (Strg + K)">
            <Search size={14} aria-hidden="true" />
            <kbd>Ctrl K</kbd>
          </button>
          <a className="pm-nav__app" href={STUDIO_URL} rel="noopener noreferrer">
            Studio-Login <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a className="pm-btn pm-btn--sm" href="#kontakt">Projekt besprechen</a>
          <button
            type="button"
            className="pm-nav__toggle"
            aria-expanded={open}
            aria-controls="pm-menu"
            aria-label={open ? "Menü schließen" : "Menü öffnen"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {/* Mobiles Menü in der Reihenfolge der Navigation: Seiten als Zeilen mit einem Satz dazu, Creator Studio als Karte mit den
          Gesichtern der Figuren, unten die beiden Wege weiter (Anfrage, Anmeldung). Die Einträge fahren beim Öffnen nacheinander ein. */}
      <div id="pm-menu" className="pm-menu" hidden={!open}>
        <nav aria-label="Mobile Navigation" className="pm-menu__nav">
          {NAV_LINKS.map((link, index) => {
            const current = pathname === link.href;
            const order = { "--pm-i": index } as CSSProperties;
            if (link.href === "/creator-studio") {
              return (
                <Link key={link.href} to={link.href} className={`pm-menu__feature${current ? " is-active" : ""}`} aria-current={current ? "page" : undefined} onClick={() => setOpen(false)} style={order}>
                  <img loading="lazy" className="pm-menu__bg" src={MENU_POSTER} alt="" decoding="async" />
                  <span className="pm-menu__kicker">Eigenes Produkt</span>
                  <strong>{link.label}</strong>
                  <span className="pm-menu__hint">{link.hint}</span>
                  <span className="pm-menu__faces">
                    {CREATORS.map((creator) => (
                      <img loading="lazy" key={creator.id} src={creator.avatar} alt="" width={30} height={30} decoding="async" />
                    ))}
                    <em>Vier KI-Figuren aus dem Studio</em>
                  </span>
                  <span className="pm-menu__go" aria-hidden="true"><ArrowRight size={18} /></span>
                </Link>
              );
            }
            const Icon = MENU_ICONS[link.href];
            return (
              <Link key={link.href} to={link.href} className={`pm-menu__row${current ? " is-active" : ""}`} aria-current={current ? "page" : undefined} onClick={() => setOpen(false)} style={order}>
                <span className="pm-menu__icon" aria-hidden="true">
                  {Icon ? <Icon size={20} strokeWidth={1.7} /> : <img loading="lazy" src={FOUNDER.avatar} alt="" width={46} height={46} decoding="async" />}
                </span>
                <span className="pm-menu__text">
                  <strong>{link.label}</strong>
                  <em>{link.hint}</em>
                </span>
                <ArrowRight className="pm-menu__chev" size={18} aria-hidden="true" />
              </Link>
            );
          })}
        </nav>
        <div className="pm-menu__foot" style={{ "--pm-i": NAV_LINKS.length } as CSSProperties}>
          <a className="pm-btn" href="#kontakt" onClick={() => setOpen(false)}>Projekt besprechen</a>
          <a className="pm-btn pm-btn--ghost" href={STUDIO_URL} rel="noopener noreferrer">Studio-Login <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </header>
  );
};

// Kontaktangaben aus den Einstellungen der Website (dieselben wie in der Fußzeile), sonst die aus content.ts.
const useDirectContact = () => {
  const { getJsonSetting } = useSiteSettings();
  const items = getJsonSetting<FooterContactItem[]>("footer_contact_items", []);
  const pick = (icon: string) => (Array.isArray(items) ? items : []).find((item) => item?.icon === icon)?.value?.trim();
  return { phone: pick("phone") || DIRECT_CONTACT.phone, mail: pick("mail") || DIRECT_CONTACT.mail };
};
const DirectContact = () => {
  const { phone, mail } = useDirectContact();
  return (
    <div className="pv-direct">
      <span>Lieber direkt? Ruf an oder schreib.</span>
      <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}><Phone size={18} aria-hidden="true" />{phone}</a>
      <a href={`mailto:${mail}`}><Mail size={18} aria-hidden="true" />{mail}</a>
    </div>
  );
};

// Anfrageformular der Premium-Seiten. Es schreibt dieselben Felder in dieselbe Tabelle (`leads`) wie das
// bestehende Kontaktformular, damit Admin-Bereich und Benachrichtigungen unverändert weiterlaufen.
export const PremiumContact = ({ title = "Erzähl uns, was du vorhast.", interest, kicker = true }: { title?: string; interest?: string; kicker?: boolean }) => {
  const { activeSiteId } = useSiteContext();
  const { toast } = useToast();
  const siteId = activeSiteId || DEFAULT_SITE_ID;
  const [form, setForm] = useState(() => ({ name: "", email: "", company: "", service: takePendingInterest() || interest || "", description: "", privacy: false }));
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const update = (field: string, value: string | boolean) => setForm((previous) => ({ ...previous, [field]: value }));

  // Vorauswahl aus Buttons und Befehlspalette ("Pilot anfragen", "Projekt anfragen").
  useEffect(() => {
    const onInterest = (event: Event) => {
      const option = (event as CustomEvent<string>).detail;
      // Die Vorauswahl ist damit angekommen: Sie darf nicht liegen bleiben und auf der nächsten Seite noch einmal greifen.
      takePendingInterest();
      if (INTERESTS.some((item) => item.value === option)) setForm((previous) => ({ ...previous, service: option }));
    };
    window.addEventListener(INTEREST_EVENT, onInterest);
    return () => window.removeEventListener(INTEREST_EVENT, onInterest);
  }, []);

  // Beim Wechsel auf eine andere Seite bleibt das Formular dasselbe Element: Das Anliegen der neuen Seite ersetzt das der alten,
  // solange noch nichts abgeschickt ist. Eine Vorauswahl aus einem Button (oben) kommt danach und gewinnt.
  const firstInterest = useRef(true);
  const trap = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (firstInterest.current) {
      firstInterest.current = false;
      return;
    }
    setForm((previous) => ({ ...previous, service: takePendingInterest() || interest || "" }));
  }, [interest]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    // Das unsichtbare Feld füllt kein Mensch aus: Wer es füllt, bekommt die Bestätigung, und nichts wird gespeichert.
    if (trap.current?.value) {
      setSent(true);
      return;
    }
    setSending(true);
    try {
      const { error } = await supabase.from("leads").insert({
        site_id: siteId,
        name: form.name,
        company: form.company || null,
        email: form.email,
        phone: null,
        service: form.service || null,
        budget: null,
        website: null,
        description: form.description || null,
      });
      if (error) throw error;
      setSent(true);
      toast({ title: "Anfrage gesendet", description: "Wir melden uns persönlich bei dir." });
    } catch (error) {
      console.error("Lead submit failed", error);
      toast({
        title: "Senden fehlgeschlagen",
        description: "Deine Anfrage wurde nicht gesendet. Bitte versuche es erneut.",
        variant: "destructive",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="kontakt" className="pm-section pm-contact" aria-labelledby="pm-contact-title">
      <div className="pm-wrap pm-contact__grid">
        <Reveal className="pm-contact__lead">
          {kicker ? <p className="pm-kicker">Dein nächster Schritt</p> : null}
          <h2 id="pm-contact-title" className="pm-h2">{title}</h2>
          <p className="pm-body">Worum geht es, und was soll es dir bringen? Ein paar Sätze reichen. Wir nehmen nicht jedes Projekt an, aber du bekommst eine persönliche Antwort mit einem konkreten nächsten Schritt.</p>
          <ul className="pm-contact__facts">
            <li>Du sprichst direkt mit dem Gründer, ohne Vertriebsteam dazwischen.</li>
            <li>Los geht es mit einem kostenlosen Erstgespräch.</li>
            <li>Wir arbeiten für Unternehmen und Selbstständige, nicht für Privatpersonen.</li>
            <li>Creator Studio ist in der Pilotphase, der Zugang läuft auf Anfrage.</li>
          </ul>
          <DirectContact />
        </Reveal>
        <Reveal delay={0.1}>
          {sent ? (
            <div className="pm-form pm-form--done" role="status">
              <CheckCircle2 size={44} aria-hidden="true" />
              <h3>Danke, deine Anfrage ist angekommen.</h3>
              <p>Wir melden uns persönlich bei dir.</p>
            </div>
          ) : (
            <form className="pm-form" onSubmit={submit}>
              <input ref={trap} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
              <div className="pm-form__two">
                <label>
                  <span>Name</span>
                  <input required maxLength={120} autoComplete="name" value={form.name} onChange={(e) => update("name", e.target.value)} />
                </label>
                <label>
                  <span>E-Mail</span>
                  <input required maxLength={200} type="email" autoComplete="email" value={form.email} onChange={(e) => update("email", e.target.value)} />
                </label>
              </div>
              <fieldset className="pm-form__topics">
                <legend>Worum geht es?</legend>
                <div className="pm-form__chips">
                  {INTERESTS.map(({ value, label }) => (
                    <label key={value} className={`pm-topic${form.service === value ? " is-on" : ""}`}>
                      <input type="radio" name="pm-topic" value={value} checked={form.service === value} onChange={() => update("service", value)} />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <label>
                <span>Unternehmen oder selbstständige Tätigkeit</span>
                <input required maxLength={160} autoComplete="organization" value={form.company} onChange={(e) => update("company", e.target.value)} />
              </label>
              <label>
                <span>Deine Nachricht</span>
                <textarea required maxLength={4000} rows={5} aria-describedby="pm-form-hint" value={form.description} onChange={(e) => update("description", e.target.value)} />
                <small id="pm-form-hint">Bei größeren Projekten hilft uns: Was soll das System können, was ist schon im Einsatz, und bis wann brauchst du es?</small>
              </label>
              {/* Kein Einwilligungstext: Die Datenschutzerklärung (Abschnitt 9.3) stützt die Bearbeitung der Anfrage auf vorvertragliche
                  Maßnahmen und berechtigtes Interesse (Art. 6 Abs. 1 lit. b und f DSGVO), nicht auf eine Einwilligung. Das Häkchen
                  bestätigt deshalb nur, dass die Datenschutzerklärung zur Kenntnis genommen wurde. */}
              <label className="pm-form__privacy">
                <input type="checkbox" required checked={form.privacy} onChange={(e) => update("privacy", e.target.checked)} />
                <span>
                  Ich habe die <Link to="/datenschutz">Datenschutzerklärung</Link> zur Kenntnis genommen. Meine Angaben werden verwendet, um meine Anfrage zu bearbeiten und zu beantworten.
                </span>
              </label>
              <button className="pm-btn pm-btn--block" type="submit" disabled={sending}>
                {sending ? "Wird gesendet …" : "Anfrage senden"}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
};

const FOOTER_GROUPS = [
  {
    title: "Leistungen",
    links: [
      { label: "Webentwicklung und Onlineshops", to: "/webentwicklung" },
      { label: "KI-Automatisierung", to: "/ki-automatisierung" },
      { label: "Webdesign", to: "/webdesign" },
      { label: "SEO und Local SEO", to: "/seo" },
      { label: "Technische SEO", to: "/technische-seo" },
      { label: "KI-Sichtbarkeit", to: "/ki-sichtbarkeit" },
      { label: "Alle Leistungen", to: "/leistungen" },
    ],
  },
  {
    title: "Digital-Perfect",
    links: [
      { label: "Referenzen", to: "/projekte" },
      { label: "Gründer", to: "/#gruender" },
      { label: "Kontakt", to: "/kontakt" },
    ],
  },
  {
    title: "Creator Studio",
    links: [
      { label: "Das Produkt", to: "/creator-studio" },
      { label: "Beispiele ansehen", to: "/#creator" },
      { label: "Freie Videos", to: "/#welten" },
    ],
  },
] as const;

const FALLBACK_LEGAL = [
  { label: "Impressum", url: "/impressum" },
  { label: "Datenschutz", url: "/datenschutz" },
  { label: "AGB", url: "/agb" },
];

// Großer Schriftzug am Ende der Fußzeile, wie das Logo: helle Buchstaben, oranger Punkt. Die Buchstaben haben Tiefe und
// richten sich nacheinander aus der Fläche auf, sobald der Schriftzug im Bild ist; danach läuft ein oranger Lichtstreif
// darüber, am Rechner neigt sich das Ganze zur Maus. Jeder Buchstabe ist ein eigenes Element (außen die Bewegung und die
// Tiefe, innen die Füllung), der Schriftzug ist für Vorleseprogramme ausgeblendet: Der Name steht oben schon als Logo.
const FootMark = ({ brand }: { brand: string }) => {
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.35);
  const letters = Array.from(`${brand}.`);
  return (
    <div className={`pv-foot__mark${onScreen ? " is-live" : ""}`} ref={ref} aria-hidden="true">
      <Tilt className="pv-foot__tilt" max={6}>
        <p className="pv-foot__word">
          {letters.map((char, index) => {
            const shown = char === " " ? "\u00a0" : char;
            return (
              <span key={index} data-char={shown} className={index === letters.length - 1 ? "is-dot" : undefined} style={{ "--pm-i": index } as CSSProperties}>
                <i>{shown}</i>
              </span>
            );
          })}
        </p>
      </Tilt>
    </div>
  );
};

// Fußzeile in der Sprache der Premium-Seiten. Rechtliche Links und Kontaktangaben kommen wie bisher aus den
// Einstellungen der Website, damit sie an einer Stelle gepflegt werden.
const PremiumFooter = ({ brand }: { brand: string }) => {
  const { settings } = useGlobalTheme();
  const { getJsonSetting } = useSiteSettings();
  // Die AGB werden erst abgefragt, wenn die Fußzeile in die Nähe des Bildes kommt, und nur mit echtem Text verlinkt.
  const [footRef, footNear] = useOnScreen<HTMLElement>(0, "800px");
  const terms = useLegalPage("agb", footNear);
  const legal = withoutUnpublishedTerms<{ label: string; url: string }>(
    Array.isArray(settings.footer_legal_links) && settings.footer_legal_links.length ? settings.footer_legal_links : FALLBACK_LEGAL,
    isLegalPagePublishable(terms.data),
  );
  const contact = getJsonSetting<FooterContactItem[]>("footer_contact_items", defaultFooterContactItems).filter((item) => item?.value?.trim());
  const mail = contact.find((item) => (item.icon || "mail") === "mail")?.value.trim();

  return (
    <footer className="pv-foot" ref={footRef}>
      <div className="pm-wrap">
        <div className="pv-foot__top">
          <div className="pv-foot__brand">
            <Link to="/" className="pm-logo" aria-label={`${brand}, zur Startseite`}>
              {brand}
              <span className="pm-logo__dot">.</span>
            </Link>
            <p>Softwareentwicklung, Webdesign, KI-Automatisierung und SEO aus Linz. Dazu über zehn eigene Plattformen, darunter RankScout, TierTarif und Creator Studio. Für Unternehmen und Selbstständige in Österreich.</p>
            <div className="pv-foot__actions">
              <a className="pm-btn pm-btn--sm" href="#kontakt">Anfrage senden</a>
              <a className="pv-foot__app" href={STUDIO_URL} rel="noopener noreferrer">
                Studio-Login <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
          <nav className="pv-foot__nav" aria-label="Fußnavigation">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.title}>
                <h2>{group.title}</h2>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h2>Rechtliches</h2>
              <ul>
                {legal.map((link) => (
                  <li key={link.url}>
                    <Link to={link.url}>{link.label}</Link>
                  </li>
                ))}
                <li>
                  <button type="button" onClick={openCookieSettings}>Cookie-Einstellungen</button>
                </li>
              </ul>
            </div>
          </nav>
        </div>
        <FootMark brand={brand} />
        <div className="pv-foot__bottom">
          <p>{`© ${new Date().getFullYear()} ${brand}. Linz, Österreich.`}</p>
          {mail ? <a href={`mailto:${mail}`}>{mail}</a> : null}
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            Nach oben <ArrowUp size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};

/** Merkt sich die Stelle auf der Seite und stellt sie bei „Zurück“ und „Vor“ wieder her. */
export const usePagePosition = () => {
  const { key, pathname, hash } = useLocation();
  const type = useNavigationType();
  const id = useSpot();

  // Seitenwechsel: mit „Zurück“ und „Vor“ an die letzte Stelle, sonst zum Anker (z. B. /#projekte) oder nach oben.
  // Geht jemand zurück, bevor die nächste Seite geladen ist, war diese hier nur versteckt: Dann läuft der Effekt mit demselben Eintrag
  // noch einmal, und das Fenster steht inzwischen ganz oben.
  const shown = useRef({ id: "", pathname: "" });
  useLayoutEffect(() => {
    const inPage = shown.current.pathname === pathname && shown.current.id !== id;
    shown.current = { id, pathname };
    if (type === "POP") {
      // Sprungmarken und „Zurück“ innerhalb der Seite erledigt der Browser selbst.
      if (inPage) return;
      const spot = spots.get(id);
      if (spot !== undefined) {
        window.scrollTo({ top: spot, behavior: "instant" });
        return;
      }
    }
    if (hash) {
      const timer = window.setTimeout(() => scrollToId(hash.slice(1)), 80);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [id, type, pathname, hash]);

  // Während eines Wechsels gehört der Verlauf schon der nächsten Seite: Dann wird nichts gemerkt.
  useEffect(() => {
    const save = () => {
      if (((window.history.state as { key?: string } | null)?.key ?? "default") === key) spots.set(id, window.scrollY);
    };
    save();
    window.addEventListener("scroll", save, { passive: true });
    return () => window.removeEventListener("scroll", save);
  }, [id, key]);
};

// Gemeinsamer Rahmen aller Premium-Seiten: Kopf, Befehlspalette, Tab-Leiste, Fuß.
export const PremiumShell = ({ children }: { children: ReactNode }) => {
  const { settings } = useGlobalTheme();
  const brand = settings.company_name || "Digital-Perfect";
  const [palette, setPalette] = useState(false);
  const returning = useReturning();
  usePaletteHotkey(setPalette);

  usePagePosition();

  return (
    <StillContext.Provider value={returning}>
      <div className="pm">
        <a className="pm-skip" href="#inhalt">Zum Inhalt springen</a>
        <PremiumNav brand={brand} onPalette={() => setPalette(true)} />
        <CommandPalette open={palette} onClose={() => setPalette(false)} />
        <MobileDock />
        <main id="inhalt">{children}</main>
        <PremiumFooter brand={brand} />
        <SupportWidget />
      </div>
    </StillContext.Provider>
  );
};
