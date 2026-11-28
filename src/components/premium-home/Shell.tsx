import { useEffect, useState, type CSSProperties, type FormEvent, type ReactNode, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUp, ArrowUpRight, CheckCircle2, FolderKanban, Layers, Menu, Search, X } from "lucide-react";
import SupportWidget from "@/components/support/SupportWidget";
import { supabase } from "@/integrations/supabase/client";
import { useGlobalTheme } from "@/hooks/useGlobalTheme";
import { defaultFooterContactItems, type FooterContactItem, useSiteSettings } from "@/hooks/useSiteSettings";
import { openCookieSettings } from "@/lib/cookie-consent";
import { useToast } from "@/hooks/use-toast";
import { useSiteContext } from "@/context/SiteContext";
import { isLegalPagePublishable, useLegalPage, withoutUnpublishedTerms } from "@/hooks/useLegalPages";
import { DEFAULT_SITE_ID } from "@/lib/site";
import { Reveal, Tilt } from "./motion";
import { useOnScreen } from "./media";
import { CommandPalette, INTEREST_EVENT, MobileDock, scrollToId, takePendingInterest, usePaletteHotkey } from "./AppShell";
import { CREATORS, FOUNDER, HERO_TALL, INTEREST_OPTIONS, NAV_LINKS, STUDIO_URL } from "./content";
import "@/styles/premium-home.css";
import "@/styles/premium-v5.css";

const pad = (value: number) => String(value).padStart(2, "0");

// Laufzeitmarke am linken Rand: zeigt, wie weit man auf der Seite ist, als Timecode.
const PlayheadRail = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const seconds = Math.round(progress * 150);
  return (
    <div className="pm-rail" aria-hidden="true">
      <span className="pm-rail__line" />
      <span className="pm-rail__head" style={{ top: `${progress * 100}%` }}>
        <i />
        <b>{`${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}`}</b>
      </span>
    </div>
  );
};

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
// Im mobilen Menü steht das eigene Produkt als Karte oben, die übrigen Seiten folgen in der Reihenfolge der Navigation.
const MENU_LINKS = [...NAV_LINKS.filter((link) => link.href === "/creator-studio"), ...NAV_LINKS.filter((link) => link.href !== "/creator-studio")];

const PremiumNav = ({ brand, onPalette }: { brand: string; onPalette: () => void }) => {
  const [scrolled, setScrolled] = useState(false);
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
            Zur App <ArrowUpRight size={14} aria-hidden="true" />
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
      {/* Mobiles Menü: oben das Produkt als Karte mit den Gesichtern der Creator, darunter die Seiten als Zeilen mit einem
          Satz dazu, unten die beiden Wege weiter (Anfrage, App). Die Einträge fahren beim Öffnen nacheinander ein. */}
      <div id="pm-menu" className="pm-menu" hidden={!open}>
        <nav aria-label="Mobile Navigation" className="pm-menu__nav">
          {MENU_LINKS.map((link, index) => {
            const current = pathname === link.href;
            const order = { "--pm-i": index } as CSSProperties;
            if (link.href === "/creator-studio") {
              return (
                <Link key={link.href} to={link.href} className={`pm-menu__feature${current ? " is-active" : ""}`} aria-current={current ? "page" : undefined} onClick={() => setOpen(false)} style={order}>
                  <img className="pm-menu__bg" src={HERO_TALL.poster} alt="" loading="lazy" decoding="async" />
                  <span className="pm-menu__kicker">Unser Produkt</span>
                  <strong>{link.label}</strong>
                  <span className="pm-menu__hint">{link.hint}</span>
                  <span className="pm-menu__faces">
                    {CREATORS.map((creator) => (
                      <img key={creator.id} src={creator.avatar} alt="" width={30} height={30} loading="lazy" decoding="async" />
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
                  {Icon ? <Icon size={20} strokeWidth={1.7} /> : <img src={FOUNDER.image} alt="" width={46} height={46} loading="lazy" decoding="async" />}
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
          <a className="pm-btn" href="#kontakt" onClick={() => setOpen(false)}>Anfrage senden <ArrowRight size={18} aria-hidden="true" /></a>
          <a className="pm-btn pm-btn--ghost" href={STUDIO_URL} rel="noopener noreferrer">Zur App <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </header>
  );
};

// Anfrageformular der Premium-Seiten. Es schreibt dieselben Felder in dieselbe Tabelle (`leads`) wie das
// bestehende Kontaktformular, damit Admin-Bereich und Benachrichtigungen unverändert weiterlaufen.
export const PremiumContact = ({ title = "Sprechen wir über dein Vorhaben.", interest }: { title?: string; interest?: string }) => {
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
      if ((INTEREST_OPTIONS as readonly string[]).includes(option)) setForm((previous) => ({ ...previous, service: option }));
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
          <p className="pm-kicker">Dein nächster Schritt</p>
          <h2 id="pm-contact-title" className="pm-h2">{title}</h2>
          <p className="pm-body">Website, Software, Sichtbarkeit, Automatisierung oder Creator Studio: Beschreib kurz dein Anliegen. Du erhältst eine persönliche Antwort mit einem konkreten nächsten Schritt.</p>
          <ul className="pm-contact__facts">
            <li>Du sprichst direkt mit dem Gründer, nicht mit einem Vertriebsteam.</li>
            <li>Projekte beginnen mit einem kostenlosen Erstgespräch.</li>
            <li>Wir arbeiten für Unternehmen und Selbstständige, nicht für Privatpersonen.</li>
            <li>Creator Studio ist in der Pilotphase, der Zugang läuft auf Anfrage.</li>
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          {sent ? (
            <div className="pm-form pm-form--done" role="status">
              <CheckCircle2 size={44} aria-hidden="true" />
              <h3>Vielen Dank. Deine Anfrage ist eingegangen.</h3>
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
                  {INTEREST_OPTIONS.map((option) => (
                    <label key={option} className={`pm-topic${form.service === option ? " is-on" : ""}`}>
                      <input type="radio" name="pm-topic" value={option} checked={form.service === option} onChange={() => update("service", option)} />
                      <span>{option}</span>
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
                <textarea required maxLength={4000} rows={4} value={form.description} onChange={(e) => update("description", e.target.value)} />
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
      { label: "Webdesign", to: "/webdesign" },
      { label: "Webentwicklung und Onlineshops", to: "/webentwicklung" },
      { label: "SEO und Local SEO", to: "/seo" },
      { label: "Technische SEO", to: "/technische-seo" },
      { label: "KI-Sichtbarkeit", to: "/ki-sichtbarkeit" },
      { label: "KI-Automatisierung", to: "/ki-automatisierung" },
      { label: "Alle Leistungen", to: "/leistungen" },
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
  {
    title: "Digital-Perfect",
    links: [
      { label: "Referenzen", to: "/projekte" },
      { label: "Gründer", to: "/#gruender" },
      { label: "Kontakt", to: "/kontakt" },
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
            <p>Webdesign, Webentwicklung, SEO und KI-Automatisierung aus Linz. Dazu eigene Software wie Creator Studio. Für Unternehmen und Selbstständige in Österreich.</p>
            <div className="pv-foot__actions">
              <a className="pm-btn pm-btn--sm" href="#kontakt">Anfrage senden</a>
              <a className="pv-foot__app" href={STUDIO_URL} rel="noopener noreferrer">
                Zur App <ArrowUpRight size={14} aria-hidden="true" />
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

// Gemeinsamer Rahmen aller Premium-Seiten: Kopf, Befehlspalette, Tab-Leiste, Fuß.
export const PremiumShell = ({ children }: { children: ReactNode }) => {
  const { settings } = useGlobalTheme();
  const brand = settings.company_name || "Digital-Perfect";
  const [palette, setPalette] = useState(false);
  const { pathname, hash } = useLocation();
  usePaletteHotkey(setPalette);

  // Seitenwechsel: nach oben, oder zum Anker (z. B. /#projekte).
  useEffect(() => {
    if (hash) {
      const timer = window.setTimeout(() => scrollToId(hash.slice(1)), 80);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, hash]);

  return (
    <div className="pm">
      <a className="pm-skip" href="#inhalt">Zum Inhalt springen</a>
      <PremiumNav brand={brand} onPalette={() => setPalette(true)} />
      <PlayheadRail />
      <CommandPalette open={palette} onClose={() => setPalette(false)} />
      <MobileDock />
      <main id="inhalt">{children}</main>
      <PremiumFooter brand={brand} />
      <SupportWidget />
    </div>
  );
};
