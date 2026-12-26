// Inhalte der Premium-Seiten. Nur belegte Aussagen: Funktionsumfang und Modelle stammen aus der
// Creator-Studio-Dokumentation (README, PROJEKTSTATUS), die Leistungen aus der Strategie von Digital-Perfect.
// Nicht behauptet werden: Kundenzahlen, Lip-Sync, automatisches Veröffentlichen, Ranking- oder Rechtsgarantien.

export const STUDIO_URL = "https://studio.digital-perfect.com";

// hint: die Zeile unter dem Eintrag im mobilen Menü.
export const NAV_LINKS = [
  { label: "Leistungen", href: "/leistungen", hint: "Software, KI, Plattformen und SEO" },
  { label: "Referenzen", href: "/projekte", hint: "Eigene Plattformen und Kundenprojekte" },
  { label: "Creator Studio", href: "/creator-studio", hint: "Unsere Software für KI-Content" },
  { label: "Kontakt", href: "/kontakt", hint: "Direkter Kontakt zum Gründer" },
] as const;

// Google-Unternehmensprofil von Digital-Perfect, abgelesen am 26.12.2026. Die Zahlen stehen mit Datum auf der Seite und
// werden von Hand nachgezogen; einzelne Bewertungen zitiert die Seite nicht.
export const GOOGLE_PROFILE = {
  rating: "5,0",
  count: 24,
  asOf: "Dezember 2026",
  url: "https://www.google.com/maps?cid=10718064922531300750",
} as const;

// Alle Medien wurden am 2026-11-11 in Creator Studio erzeugt (Freigabe Markus Schulz, Budget 20 USD):
// Startbilder mit Grok Imagine Image 2.0 aus den Referenzbildern der Creator, Videos mit MiniMax H3
// (Bild zu Video bzw. Text zu Video). Für das Web neu kodiert, ohne Ton. Originale bleiben im Studio.
const M = "/media/studio";

// Videos können von einer eigenen Medienadresse kommen, die nicht über das CDN der Hauptadresse läuft: VITE_MEDIA_ORIGIN,
// zum Beispiel https://media.digital-perfect.com. Ohne gültigen Wert kommen sie wie die Bilder von der Seite selbst.
export const mediaOrigin = (value: unknown): string => {
  const origin = String(value ?? "").trim().replace(/\/+$/, "");
  return /^https:\/\/[a-z0-9.-]+$/i.test(origin) ? origin : "";
};
const V = `${mediaOrigin(import.meta.env.VITE_MEDIA_ORIGIN)}${M}`;

export const AI_NOTE = "KI-generiert in Creator Studio. Maria, Laura, Maya und Leon sind fiktive KI-Figuren.";

/** Ein Kapitel des Hero: eine eigene Plattform, ihr Fenster im Raum und die Stelle im Film, an der sie an der Reihe ist. */
export type Film = {
  id: string;
  title: string;
  /** Was die Plattform ist; `short` ist die Fassung für schmale Bildschirme. */
  what: string;
  short?: string;
  /** Steht in der Leiste des Fensters. */
  host: string;
  /** Echte Ansicht der Plattform (1280 × 800, am Telefon 720 × 450). */
  shot: string;
  shotSmall: string;
  /** Licht aus dem Film auf dem Fenster, als „R, G, B“. */
  light: string;
  /** Helle Szene: So stark (0 bis 1) wird der Film am Rechner hinter dem Text zusätzlich abgedunkelt. */
  deep?: number;
  /** In diesem Kapitel trägt der Film allein, ein Fenster kommt nicht dazu. */
  full?: boolean;
  /** Freier Blick auf den Film: So viele Sekunden vor und nach `cue` steht kein Fenster davor. */
  open: readonly [number, number];
  /** Ab dieser Sekunde des durchgehenden Films gehört die Anzeige diesem Kapitel (Mitte der Überblendung). */
  cue: number;
  /** Sprungziel bei der Auswahl: erste Sekunde, in der nur noch dieses Kapitel zu sehen ist (dort liegt ein Schlüsselbild). */
  start: number;
};

/**
 * Die Hero-Filme liegen je Format als EIN durchgehender Film vor, die Überblendungen sind eingerechnet. Ein Video-Element,
 * ein Abruf, kein Wechsel zwischen Dateien: Telefone laden ein Video erst, wenn es läuft, ein zweiter Film ließ sich dort
 * nicht verlässlich vorbereiten. Der Film endet mit der Überblendung zurück auf seinen Anfang, die Schleife hat keinen Sprung.
 * Erzeugt mit scripts/hero-reel.sh (ffmpeg, xfade); die Zeiten unten gibt das Skript aus. Jedes Format hat seine eigene Folge.
 */
export type Reel = {
  src: string;
  /** Erstes Bild des Films, deckungsgleich mit dem Start. */
  poster: string;
  duration: number;
  /** Ab hier blendet der Film auf den Anfang zurück: Die Anzeige springt auf das erste Kapitel. */
  wrap: number;
  films: readonly Film[];
};

// Ansichten der Projekte: Aufnahmen der echten Seiten vom 25. und 26.12.2026. TierTarif hat seit dem 25.12.2026 eine neue
// Gestaltung und ist neu aufgenommen. Das Fenster von Creator Studio zeigt die echte Oberfläche der App (Fassung 8b7bb3d) mit
// unseren KI-Figuren, das von Kraftstamm den dort eingesetzten eigenen Baustein (der Shop selbst fragt zuerst nach dem Alter).
const shots = (file: string) => ({ shot: `${M}/system-${file}.webp`, shotSmall: `${M}/system-${file}-720.webp` });

// Die eigenen Plattformen im Hero, je eine pro Kapitel. Das Licht passt zur Szene, die dahinter läuft.
const PLATFORMS = {
  "rank-scout": { title: "RankScout", what: "Vergleichsportal", host: "rank-scout.com", ...shots("rank-scout"), light: "255, 118, 40" },
  tiertarif: { title: "TierTarif", what: "Portal für Tierversicherungen", short: "Tierversicherungen", host: "tiertarif.com", ...shots("tiertarif-rechnung"), light: "255, 212, 160" },
  "creator-studio": { title: "Creator Studio", what: "Software für KI-Content", short: "KI-Content", host: "Creator Studio", ...shots("creator-studio"), light: "255, 190, 130", full: true },
  "pudel-schulz": { title: "Pudel Schulz", what: "Hundemagazin", host: "pudelschulz.de", ...shots("pudel-schulz"), light: "236, 226, 190", deep: 0.7 },
  sternencode: { title: "Sternencode", what: "Horoskope als PDF", short: "Horoskope", host: "sternencode.de", ...shots("sternencode"), light: "120, 240, 180", deep: 1 },
} as const satisfies Record<string, Omit<Film, "id" | "open" | "cue" | "start">>;

// Zuerst steht die Szene für sich, dann kommt das Fenster, und vor der nächsten Szene ist es wieder fort.
const chapter = (id: keyof typeof PLATFORMS, cue: number, start: number, open: Film["open"]): Film => ({ id, ...PLATFORMS[id], cue, start, open });

/** Rechner, 1600 × 900: RankScout zuerst, dann TierTarif. Creator Studio zeigt dieselbe Figur an zwei Orten. */
export const HERO_WIDE: Reel = {
  src: `${V}/hero-film-v4-quer.mp4`,
  poster: `${M}/hero-film-v4-quer.webp`,
  duration: 37,
  wrap: 36.625,
  films: [
    chapter("rank-scout", 0, 0, [1, 2]),
    chapter("tiertarif", 6.542, 6.958, [1, 2.2]),
    chapter("creator-studio", 13.458, 13.875, [1, 0]),
    chapter("pudel-schulz", 22.792, 23.208, [1, 2.2]),
    chapter("sternencode", 29.708, 30.125, [1, 2.2]),
  ],
};

/** Telefon, 720 × 1280: Der Film beginnt mit Maria, die im Studio lacht. Danach folgen der Drohnenflug und der Flug durch die Alpen. */
export const HERO_TALL: Reel = {
  src: `${V}/hero-film-v4-hoch.mp4`,
  poster: `${M}/hero-film-v4-hoch.webp`,
  duration: 31.167,
  wrap: 30.792,
  films: [
    chapter("creator-studio", 0, 0, [1, 0]),
    chapter("rank-scout", 5.125, 5.542, [1, 2.6]),
    chapter("tiertarif", 12.042, 12.458, [1, 2.6]),
    chapter("pudel-schulz", 18.958, 19.375, [1, 2.2]),
    chapter("sternencode", 24.875, 25.292, [1, 2.2]),
  ],
};

export const HERO_NOTE = "Filme KI-generiert in Creator Studio, die Figuren sind fiktiv. Fenster: Ansichten unserer Plattformen.";

/** Bild hinter dem Eintrag „Creator Studio“ im mobilen Menü. */
export const MENU_POSTER = `${M}/hero-reel-tall.webp`;

export type Scene = {
  id: string;
  title: string;
  kind: "video" | "bild";
  /** Video (mp4) oder Bild (webp) */
  src: string;
  poster: string;
  thumb: string;
  /** Sehr kleine Fassung des Videos (240 × 426) für den Bilderring; Bilder haben keine. */
  ring?: string;
};

const clip = (file: string, title: string): Scene => ({
  id: file,
  title,
  kind: "video",
  src: `${V}/${file}.mp4`,
  poster: `${M}/${file}.webp`,
  thumb: `${M}/${file}-thumb.webp`,
  ring: `${V}/${file}-ring.mp4`,
});

const still = (file: string, title: string): Scene => ({
  id: file,
  title,
  kind: "bild",
  src: `${M}/${file}.webp`,
  poster: `${M}/${file}.webp`,
  thumb: `${M}/${file}-thumb.webp`,
});

// Die Beispiel-Creator aus unserem eigenen Studio. Jede Szene stammt aus denselben Referenzbildern der Figur.
// avatar: kleines Bild mit dem Gesicht nach vorn, für die runden Bildchen (Auswahl in der Galerie, mobiles Menü).
export const CREATORS = [
  {
    id: "maria",
    name: "Maria Noelle",
    avatar: `${M}/maria-cafe-thumb.webp`,
    line: "Reisen, Mode, Alltag",
    about: "Maria ist unsere erste Figur: braunes, welliges Haar, blaue Augen, Sommersprossen. Sie bleibt in jeder Szene wiedererkennbar, ob im Café, auf dem Berggipfel oder im Fotostudio.",
    scenes: [
      clip("maria-cafe", "Cappuccino am Fenster"),
      clip("maria-studio", "Lachen im Studio"),
      clip("maria-gipfel", "Morgen über den Wolken"),
      clip("maria-altstadt", "Abend in der Altstadt"),
      still("maria-see", "Abend am Bergsee"),
      still("maria-loft", "Nacht im Loft"),
    ],
  },
  {
    id: "laura",
    name: "Laura Bellame",
    avatar: `${M}/laura-strand-thumb.webp`,
    line: "Fitness, Business, Lifestyle",
    about: "Laura hat langes schwarzes Haar und helle blaue Augen. An ihr ist zu sehen, wie dieselbe Figur vom Fitnessstudio ins Büro und an den Strand wechselt.",
    scenes: [
      clip("laura-strand", "Abend am Strand"),
      clip("laura-gym", "Morgens im Studio"),
      clip("laura-buero", "Arbeitstag im Büro"),
      still("laura-neon", "Neonnacht in der Stadt"),
    ],
  },
  {
    id: "maya",
    name: "Maya MaBelle",
    avatar: `${M}/maya-lesen-thumb.webp`,
    line: "Kochen, Garten, Zuhause",
    about: "Maya ist älter als Maria und Laura und steht für ruhigere Themen: Küche, Garten, ein gutes Buch. Auch für solche Inhalte eignet sich eine KI-Figur.",
    scenes: [
      clip("maya-teig", "Brotteig am Morgen"),
      still("maya-garten", "Im Garten"),
      still("maya-lesen", "Lesestunde am Fenster"),
    ],
  },
  {
    id: "leon",
    name: "Leon Marlow",
    avatar: `${M}/leon-cafe-thumb.webp`,
    line: "Sport, Reisen, Alltag",
    about: "Leon ist unsere jüngste Figur: kurzes dunkles Haar, graugrüne Augen, Dreitagebart. Er wurde an einem Tag angelegt, mit Referenzbildern ausgestattet und in drei Szenen umgesetzt.",
    scenes: [
      still("leon-cafe", "Espresso in der Altstadt"),
      still("leon-kueste", "Abend an der Küste"),
      still("leon-gym", "Nach dem Training"),
    ],
  },
] as const;

// Freie Videos ohne Creator: ein Satz genügt. Die Beschreibungen geben den englischen Prompt sinngemäß wieder.
export const WORLDS = [
  {
    id: "vulkan",
    title: "Vulkan in der Dämmerung",
    short: "Vulkan",
    prompt: "Drohnenflug über einen aktiven Vulkan in der Dämmerung, glühende Lavaströme, Rauch von unten beleuchtet",
    src: `${V}/world-vulkan.mp4`,
    small: `${V}/world-vulkan-m.mp4`,
    poster: `${M}/world-vulkan.webp`,
    thumb: `${M}/world-vulkan-thumb.webp`,
  },
  {
    id: "alpen",
    title: "Alpen im Morgenlicht",
    short: "Alpen",
    prompt: "Drohnenflug über die Schweizer Alpen bei Sonnenaufgang, Gletscher, türkiser Bergsee, Nebel im Tal",
    src: `${V}/world-alpen.mp4`,
    small: `${V}/world-alpen-m.mp4`,
    poster: `${M}/world-alpen.webp`,
    thumb: `${M}/world-alpen-thumb.webp`,
  },
  {
    id: "wasserfall",
    title: "Wasserfall im Canyon",
    short: "Canyon",
    prompt: "Kamerafahrt um einen riesigen Wasserfall in einem moosgrünen Canyon, Gischt mit Regenbogen",
    src: `${V}/world-wasserfall.mp4`,
    small: `${V}/world-wasserfall-m.mp4`,
    poster: `${M}/world-wasserfall.webp`,
    thumb: `${M}/world-wasserfall-thumb.webp`,
  },
  {
    id: "polarlicht",
    title: "Polarlicht über dem Fjord",
    short: "Polarlicht",
    prompt: "Polarlichter in Grün und Violett über einem stillen Fjord, kleine rote Hütte mit warmem Licht",
    src: `${V}/world-polarlicht.mp4`,
    small: `${V}/world-polarlicht-m.mp4`,
    poster: `${M}/world-polarlicht.webp`,
    thumb: `${M}/world-polarlicht-thumb.webp`,
  },
  {
    id: "planet",
    title: "Filmszene: Roter Planet",
    short: "Planet",
    prompt: "Ein Astronaut geht über einen roten Wüstenplaneten auf eine leuchtende Station zu, Staub, zwei Monde",
    src: `${V}/world-planet.mp4`,
    small: `${V}/world-planet-m.mp4`,
    poster: `${M}/world-planet.webp`,
    thumb: `${M}/world-planet-thumb.webp`,
  },
] as const;

// So arbeitest du im Studio: sieben Schritte, so wie die App sie anbietet (Stand November 2026, laut PROJEKTSTATUS des Studios).
// Planung für Instagram, TikTok, X und Reddit. Das direkte Veröffentlichen auf Instagram ist gebaut, aber noch nie gegen das echte
// Instagram gelaufen (Prüfung der App durch Meta steht aus): Die Seite nennt es deshalb „in Vorbereitung“. Musik heißt: eigene Songs.
export const STEPS = [
  {
    key: "creator",
    tab: "Creator",
    title: "Creator erstellen",
    text: "Du beschreibst deine Figur in eigenen Worten: Alter, Haare, Augen, Stil. Das Studio erstellt daraus ein Hauptbild und vier weitere Ansichten. An ihnen orientiert sich jedes spätere Bild.",
  },
  {
    key: "bilder",
    tab: "Bilder",
    title: "Neue Bilder derselben Person",
    text: "Du beschreibst die gewünschte Szene, zum Beispiel „im Café, beiger Mantel“. Das Ergebnis ist ein neues Bild derselben Figur.",
  },
  {
    key: "szenen",
    tab: "Szenen",
    title: "Szenen gestalten",
    text: "Für ein längeres Video legst du Szenen an: Handlung, Kleidung und Bewegung der Figur. Auf Wunsch mit Sprecherstimme und eigener Musik.",
  },
  {
    key: "videos",
    tab: "Videos",
    title: "Videos aus Bildern und Szenen",
    text: "Aus einem Bild entsteht mit einem Klick ein Video. Du wählst Länge und Format und siehst den Preis vor dem Start.",
  },
  {
    key: "frei",
    tab: "Frei",
    title: "Freie Videos ohne Creator",
    text: "Nicht jedes Video braucht eine Person. Du beschreibst eine Landschaft oder eine Filmszene in einem Satz oder startest mit einem eigenen Bild.",
  },
  {
    key: "schnitt",
    tab: "Schnitt",
    title: "Clips schneiden",
    text: "Im integrierten Editor kürzt und ordnest du Clips, unterlegst sie mit eigener Musik und exportierst das fertige Video.",
  },
  {
    key: "posten",
    tab: "Planung",
    title: "Planen und herunterladen",
    text: "Fertige Inhalte planst du im Kalender für Instagram, TikTok, X und Reddit ein oder lädst sie herunter. Das direkte Veröffentlichen auf Instagram ist in Vorbereitung.",
  },
] as const;

export const COST_POINTS = [
  { title: "Preis vor dem Start", text: "Jeder Auftrag zeigt vorab seinen Preis. Erst deine Bestätigung startet ihn." },
  { title: "Feste Ausgabengrenzen", text: "Eine Grenze je Auftrag und ein Tagesbudget. Ist eine Grenze erreicht, startet das Studio keinen weiteren Auftrag." },
  { title: "Jede Ausgabe nachvollziehbar", text: "Verlauf und Protokoll zeigen, was jeder Auftrag gekostet hat. Tarife und Preise erhältst du auf Anfrage." },
  { title: "Für Teams ausgelegt", text: "Arbeitsbereiche, Rollen und Einladungen, wenn mehrere Personen an denselben Figuren arbeiten." },
] as const;

// Die vier Bereiche auf der Startseite, Software zuerst und am größten. `proof` nennt Projekte, an denen sich die Leistung ansehen
// lässt (Kennung aus PROJECTS), `links` führen auf die bestehenden Leistungsseiten.
export const FIELDS = [
  {
    key: "software",
    title: "Individuelle Software & Apps",
    text: "Gibt es für deinen Ablauf kein passendes Werkzeug, entwickeln wir es: Datenbank, Schnittstellen und eine Oberfläche, die im Browser läuft, am Rechner wie am Telefon.",
    skills: ["Webanwendungen", "Datenbanken", "Individuelle Apps", "Dashboards", "SaaS-Lösungen", "Kundenportale", "Schnittstellen und API-Integrationen"],
    proof: ["creator-studio", "sternencode", "pv-lead-system"],
    links: [{ label: "Softwareentwicklung ansehen", href: "/webentwicklung" }],
  },
  {
    key: "ki",
    title: "KI-Entwicklung & Automatisierung",
    text: "KI liest, ordnet und bereitet vor, deine vorhandenen Systeme erledigen den Rest. Entscheidungen und Freigaben bleiben bei deinem Team.",
    skills: ["Individuelle KI-Anwendungen", "Automatisierte Geschäftsprozesse", "Dokumentenverarbeitung", "KI-Agenten", "Leadmanagement", "Systemübergreifende Automatisierungen"],
    proof: ["creator-studio", "seedsnmore"],
    links: [{ label: "KI-Automatisierung ansehen", href: "/ki-automatisierung" }],
  },
  {
    key: "plattformen",
    title: "Digitale Plattformen & E-Commerce",
    text: "Portale, Magazine und Onlineshops, die Inhalte, Kunden und Zahlungen an einem Ort zusammenführen.",
    skills: ["Vergleichsportale", "Content-Plattformen", "Digitale Geschäftsmodelle", "Websites und Onlineshops", "Kunden- und Verwaltungsbereiche", "Zahlungs- und Buchungssysteme"],
    proof: ["rank-scout", "tiertarif", "mm-pools"],
    links: [{ label: "Webdesign", href: "/webdesign" }, { label: "Webentwicklung und Onlineshops", href: "/webentwicklung" }],
  },
  {
    key: "seo",
    title: "SEO & digitale Sichtbarkeit",
    text: "Was wir bauen, soll gefunden werden: bei Google, in der lokalen Suche und in KI-Antworten. Dafür arbeiten wir an Technik und Inhalten und messen, was sich verändert.",
    skills: ["Technische SEO", "KI-Sichtbarkeit", "Suchmaschinenoptimierung", "Local SEO", "Messbare Analyse und Weiterentwicklung"],
    proof: ["rank-scout", "kraftstamm"],
    links: [{ label: "SEO und Local SEO", href: "/seo" }, { label: "Technische SEO", href: "/technische-seo" }, { label: "KI-Sichtbarkeit", href: "/ki-sichtbarkeit" }],
  },
] as const;

// KI-Ablauf zum Ausprobieren: drei Beispiele mit erfundenen Daten, je fünf Stationen. Station 4 wartet immer auf einen Menschen.
// `problem` ist die Ausgangslage im Betrieb, `system` das Werkzeug, das an dieser Station angebunden ist.
type FlowStep = { system: string; title: string; text?: string; tags?: readonly string[] };
export const FLOW_STATIONS = ["Eingang", "KI liest", "KI bereitet vor", "Du entscheidest", "System erledigt"] as const;
export const FLOWS: readonly { key: string; tab: string; more?: string; problem: string; steps: readonly [FlowStep, FlowStep, FlowStep, FlowStep, FlowStep] }[] = [
  {
    key: "anfrage",
    tab: "Anfrage",
    more: "beantworten",
    problem: "Anfragen kommen zu jeder Uhrzeit und bleiben liegen, bis jemand Zeit findet.",
    steps: [
      { system: "Website-Formular", title: "Anfrage über die Website", text: "„Wir brauchen eine neue Website mit Terminbuchung.“" },
      { system: "KI-Modell", title: "Thema erkannt", tags: ["Webdesign", "Terminbuchung", "Neukunde"] },
      { system: "Textbausteine", title: "Antwort als Entwurf", text: "Mit den passenden Rückfragen und einem Terminvorschlag." },
      { system: "Dein Team", title: "Entwurf prüfen" },
      { system: "E-Mail und Kundenverwaltung", title: "Versand und Ablage", text: "Antwort verschickt, Kontakt und Termin sind eingetragen." },
    ],
  },
  {
    key: "angebot",
    tab: "Angebot",
    more: "vorbereiten",
    problem: "Jedes Angebot entsteht von Hand, Preise und Texte liegen an verschiedenen Stellen.",
    steps: [
      { system: "E-Mail-Postfach", title: "Anfrage per E-Mail", text: "„Onlineshop, rund 80 Produkte, Start im Frühjahr.“" },
      { system: "KI-Modell", title: "Bedarf erkannt", tags: ["Onlineshop", "Produktimport", "Schulung"] },
      { system: "Preisliste und Textbausteine", title: "Angebot als Entwurf", text: "Positionen, Preise und Texte sind schon eingesetzt." },
      { system: "Dein Team", title: "Preise und Umfang prüfen" },
      { system: "E-Mail und Kalender", title: "PDF und Erinnerung", text: "Angebot verschickt, Nachfassen ist vorgemerkt." },
    ],
  },
  {
    key: "daten",
    tab: "Daten",
    more: "übertragen",
    problem: "Rechnungen kommen als PDF, und jemand tippt die Angaben in die Buchhaltung ab.",
    steps: [
      { system: "E-Mail-Postfach", title: "Rechnung als PDF", text: "Kommt per E-Mail von einem Lieferanten." },
      { system: "KI-Modell", title: "Angaben erkannt", tags: ["Lieferant", "Betrag", "Fälligkeit"] },
      { system: "Kontenplan", title: "Buchungsvorschlag", text: "Konto und Steuersatz sind schon eingetragen." },
      { system: "Dein Team", title: "Vorschlag prüfen" },
      { system: "Buchhaltung und Archiv", title: "Übertragung und Archiv", text: "In die Buchhaltung übernommen, PDF abgelegt." },
    ],
  },
];

// Die vier Geschäftsbereiche auf den Unterseiten. Jede Karte nennt zuerst den Nutzen für das Unternehmen, dann die Leistung, und führt
// auf die wichtigste Seite des Bereichs. Nutzen heißt hier Ziel der Arbeit, kein zugesagtes Ergebnis.
export const PILLARS = [
  { code: "WEB", title: "Webdesign, Webentwicklung und Software", text: "Deine Website ist dein wichtigster Vertriebskanal. Wir gestalten und entwickeln Websites, Onlineshops und Web-Anwendungen, die schnell laden, Vertrauen schaffen und Besucher zur Anfrage führen.", href: "/webdesign", cta: "Webdesign ansehen" },
  { code: "SEO", title: "SEO, Local SEO und KI-Sichtbarkeit", text: "Aufträge gehen an die Unternehmen, die gefunden werden. Wir arbeiten an Technik, Inhalten und lokaler Auffindbarkeit, damit dein Unternehmen bei Google und in KI-Antworten präsent ist, wenn Kunden suchen.", href: "/seo", cta: "SEO ansehen" },
  { code: "KI", title: "KI-Automatisierung und KI-Agenten", text: "Routinearbeit bindet Zeit, die im Kerngeschäft fehlt. Wir automatisieren wiederkehrende Abläufe mit KI und verbinden deine Systeme, damit sich dein Team auf Kunden und Aufträge konzentrieren kann.", href: "/ki-automatisierung", cta: "KI-Automatisierung ansehen" },
  { code: "SOFT", title: "Eigene Softwareprodukte und Plattformen", text: "Wir entwickeln und betreiben eigene Produkte, darunter Creator Studio und mehrere Vergleichsportale. Die Erfahrung aus dem laufenden Betrieb fließt in jedes Kundenprojekt ein.", href: "/creator-studio", cta: "Creator Studio ansehen" },
] as const;

// Alle Leistungsseiten in einer Zeile unter den vier Bereichen.
export const SERVICE_LINKS = [
  { label: "Webdesign", href: "/webdesign" },
  { label: "Webentwicklung und Onlineshops", href: "/webentwicklung" },
  { label: "SEO und Local SEO", href: "/seo" },
  { label: "Technische SEO", href: "/technische-seo" },
  { label: "KI-Sichtbarkeit", href: "/ki-sichtbarkeit" },
  { label: "KI-Automatisierung", href: "/ki-automatisierung" },
] as const;

// Beispielablauf eines technischen Audits für das Terminal im Service-Teil (Ablauf, keine Ergebnisse).
export const AUDIT_LINES = [
  { kind: "cmd", text: "$ dp audit --ziel website --tiefe voll" },
  { kind: "step", text: "› crawling ........ seiten, weiterleitungen" },
  { kind: "step", text: "› indexierung ..... was google wirklich sieht" },
  { kind: "step", text: "› ladezeit ........ core web vitals messen" },
  { kind: "step", text: "› struktur ........ daten für suche und ki" },
  { kind: "step", text: "› ki-antworten .... wirst du genannt?" },
  { kind: "done", text: "✓ bericht: konkrete schritte, keine garantien" },
] as const;

/**
 * Projekte. Vier Arten: eigene Plattformen (wir entwickeln und betreiben sie), individuelle Software, Kundenprojekte und
 * interne Systeme (INTERNAL_SYSTEMS, ohne Ansicht). Jede Angabe ist am Code, an den Unterlagen oder auf der Seite selbst
 * nachgeprüft (Stand 26.12.2026); `share` nennt auch, was von anderen kommt.
 */
export type ProjectGroup = "own" | "software" | "client";
export type Project = {
  id: string;
  name: string;
  /** Steht in der Leiste des Fensters. */
  host: string;
  kind: string;
  group: ProjectGroup;
  /** Echte Ansicht (1280 × 800 und 720 × 450). */
  shot: string;
  shotSmall: string;
  /** Nur bei öffentlichen Seiten. */
  href?: string;
  /** Welche Aufgabe das Projekt löst. */
  problem: string;
  built: readonly string[];
  share: string;
  tech: readonly string[];
};

export const PROJECTS: readonly Project[] = [
  {
    id: "rank-scout",
    name: "RankScout",
    host: "rank-scout.com",
    kind: "Vergleichsportal für Versicherungen, Finanzen und Energie",
    group: "own",
    ...shots("rank-scout"),
    href: "https://rank-scout.com",
    problem: "Wer Strom, Kredit oder Versicherung vergleichen will, sucht sonst auf vielen einzelnen Seiten. RankScout bündelt Vergleiche und Rechner an einem Ort.",
    built: ["Vergleichsseiten aus einer gemeinsamen Datenbank", "Verwaltung für Inhalte, Weiterleitungen und Anfragen", "Fertig ausgelieferte Seiten für Suchmaschinen", "Forum für Rückfragen"],
    share: "Konzept, Entwicklung und Betrieb",
    tech: ["React", "TypeScript", "Supabase"],
  },
  {
    id: "tiertarif",
    name: "TierTarif",
    host: "tiertarif.com",
    kind: "Portal für Tierversicherungen",
    group: "own",
    ...shots("tiertarif-rechnung"),
    href: "https://tiertarif.com",
    problem: "Was eine Tierversicherung zahlt, steht im Kleingedruckten. TierTarif rechnet an Beispielen vor, welcher Betrag am Halter hängen bleibt.",
    built: ["Beispielrechnung nach Gebührensatz", "Ratgeber für Hund, Katze und Pferd", "Vergleiche zu Wartezeit und Jahresgrenze", "Fertig ausgelieferte Seiten für Suchmaschinen"],
    // Der Tarifrechner auf tiertarif.com ist von einem externen Anbieter eingebunden, er ist keine eigene Entwicklung.
    share: "Konzept, Gestaltung, Entwicklung und Betrieb. Den Tarifrechner liefert ein externer Anbieter.",
    tech: ["React", "TypeScript", "Supabase"],
  },
  {
    id: "creator-studio",
    name: "Creator Studio",
    host: "Creator Studio",
    kind: "Software für KI-Content",
    group: "own",
    ...shots("creator-studio"),
    href: "/creator-studio",
    problem: "KI-Figuren sehen von Bild zu Bild schnell anders aus. Creator Studio hält sie über feste Referenzbilder wiedererkennbar.",
    built: ["KI-Figuren mit festen Ansichten", "Bilder, Videos und Szenen in Serie", "Schnitteditor und Content-Kalender", "Arbeitsbereiche, Rollen und Kostengrenzen"],
    share: "Konzept, Gestaltung, Entwicklung und Betrieb. Die KI-Modelle kommen von externen Anbietern.",
    tech: ["TypeScript", "Node.js", "PostgreSQL", "KI-Schnittstellen"],
  },
  {
    id: "pudel-schulz",
    name: "Pudel Schulz",
    host: "pudelschulz.de",
    kind: "Hundemagazin",
    group: "own",
    ...shots("pudel-schulz"),
    href: "https://pudelschulz.de",
    problem: "Hundehalter suchen Antworten zu Gesundheit, Futter und Erziehung. Das Magazin ordnet sie nach Themen.",
    built: ["Magazin für alle Rassen", "Suche über alle Beiträge", "Rechner für den Alltag mit Hund"],
    share: "Konzept, Aufbau, Inhalte und Betrieb",
    tech: ["WordPress"],
  },
  {
    id: "sternencode",
    name: "Sternencode",
    host: "sternencode.de",
    kind: "Persönliche Horoskope als PDF",
    group: "own",
    ...shots("sternencode"),
    href: "https://sternencode.de",
    problem: "Jeder Report entsteht für eine Person neu. Sternencode erledigt den Weg von der Bestellung bis zum fertigen PDF automatisch.",
    built: ["Neun Reports und drei Pakete", "Bestellung und Bezahlung online", "Versand von PDF und Rechnung per E-Mail", "Eigene Verwaltung"],
    share: "Konzept, Gestaltung, Entwicklung und Betrieb. Die astrologische Berechnung kommt über eine externe Schnittstelle.",
    tech: ["React", "TypeScript", "Express", "Stripe"],
  },
  {
    id: "media-bro",
    name: "Media-Bro",
    host: "media-bro.de",
    kind: "Magazin für KI und digitale Praxis",
    group: "own",
    ...shots("media-bro"),
    href: "https://media-bro.de",
    problem: "KI-Werkzeuge ändern sich schnell. Das Magazin erklärt sie mit Quellen und nennt das Datum der letzten Prüfung.",
    built: ["Eigenes WordPress-Theme", "Eigenes Plugin für die Inhalte", "Testumgebung und Auslieferung über Git"],
    share: "Konzept, Gestaltung, Entwicklung und Betrieb",
    tech: ["WordPress", "PHP", "Docker"],
  },
  {
    // Ohne Verweis: Die Demo ist nicht öffentlich freigegeben (Stand 26.12.2026).
    id: "pv-lead-system",
    name: "PV Lead System",
    host: "PV Lead System",
    kind: "Rechner und Anfragen für Photovoltaik",
    group: "software",
    ...shots("pv-system"),
    problem: "Wer eine Photovoltaikanlage plant, will zuerst eine Größenordnung. Die Rechner liefern sie sofort und geben die Eckdaten mit der Anfrage weiter.",
    built: ["Rechner für Anlage, Speicher und Stromkosten", "Förder-Check und Anfrageformular", "Verwaltung mit Anfragen und Auswertung"],
    share: "Konzept und Entwicklung",
    tech: ["React", "TypeScript", "Supabase"],
  },
  {
    id: "mm-pools",
    name: "M&M Pools",
    host: "mmpool.at",
    kind: "Onlineshop für Pools und Zubehör",
    group: "client",
    ...shots("mm-pool"),
    href: "https://mmpool.at",
    problem: "Ein großes Sortiment braucht klare Wege. Gestaltung, Menü und Kategorien führen jetzt schneller zum passenden Produkt.",
    built: ["Gestaltung und Navigation des Shops", "Kategorien bereinigt, mit Weiterleitungen", "Titel, Beschreibungen und strukturierte Daten"],
    share: "Gestaltung, Struktur und Suchmaschinen\u00adoptimierung",
    tech: ["Shopify", "Liquid"],
  },
  {
    id: "seedsnmore",
    name: "SeedsnMore",
    host: "seedsnmore.at",
    kind: "Onlineshop für Pflanzenbedarf",
    group: "client",
    ...shots("seedsnmore"),
    href: "https://seedsnmore.at",
    problem: "Neue Produkte von Hand anzulegen kostet Zeit. Ein eigenes Importwerkzeug bereitet sie vor, online gehen sie erst nach der Freigabe.",
    built: ["Import über die Schnittstelle des Shops", "Testlauf mit einem Produkt vor dem vollen Import", "Preisabgleich und Protokoll"],
    share: "Entwicklung des Importwerkzeugs",
    tech: ["WooCommerce", "REST-API", "Node.js"],
  },
  {
    id: "kraftstamm",
    name: "Kraftstamm",
    host: "kraftstamm.at",
    kind: "Onlineshop, Österreich",
    group: "client",
    ...shots("kraftstamm"),
    href: "https://kraftstamm.at",
    problem: "Käufer suchen nach Sorte und Größe. Eigene Bausteine im Shop führen sie in wenigen Schritten zum passenden Artikel.",
    built: ["Größenauswahl, Sorten- und Bestandsliste", "Regionale Seiten", "Technische und inhaltliche SEO"],
    share: "Entwicklung der Shop-Bausteine und Suchmaschinen\u00adoptimierung",
    tech: ["Shopify", "Liquid"],
  },
];

/** Zweite Ansicht aus Creator Studio für die Leistungen: der Schnitteditor. */
export const SOFTWARE_VIEW = {
  name: "Creator Studio mit Zeitleiste und Vorschau im Schnitteditor",
  host: "Creator Studio, Schnitteditor",
  shot: `${M}/system-creator-studio-editor.webp`,
  shotSmall: `${M}/system-creator-studio-editor-720.webp`,
};
export const projectOf = (id: string): Project => {
  const project = PROJECTS.find((item) => item.id === id);
  if (!project) throw new Error(`Unbekanntes Projekt: ${id}`);
  return project;
};

// Interne Systeme: ohne Ansicht und ohne Verweis, weil darin Geschäftsdaten stehen.
export const INTERNAL_SYSTEMS = [
  { name: "Digital-Perfect Hub", text: "Die Verwaltung hinter dieser Website: Seiten, Medien, Anfragen, Rollen und Domains in einer Oberfläche." },
  { name: "Produktimport für Onlineshops", text: "Liest Lieferantendaten ein, prüft sie und legt neue Produkte als Entwurf an. Veröffentlicht wird nach der Freigabe." },
] as const;

export const GROUP_LABEL: Record<ProjectGroup, string> = { own: "Eigene Plattform", software: "Individuelle Software", client: "Kundenprojekt" };

// Für die Seite „Referenzen“: Dort stehen nur Projekte, die öffentlich erreichbar sind.
type PublicProject = Project & { href: string };
const isPublic = (project: Project): project is PublicProject => Boolean(project.href);
export const OWN_PLATFORMS = PROJECTS.filter((project) => project.group === "own").filter(isPublic);
export const CLIENT_PROJECTS = PROJECTS.filter((project) => project.group === "client").filter(isPublic);
// Drei Ansichten für den Fächer im Kopf der Unterseiten.
export const FAN_PROJECTS = ["rank-scout", "tiertarif", "sternencode"].map(projectOf);

export const FOUNDER = {
  name: "Markus Schulz",
  role: "Gründer, Digital-Perfect",
  image: "/markus-schulz-gruender-ceo-digital-perfect.webp",
  text: "Markus Schulz ist Entwickler, SEO-Spezialist und Gründer von Digital-Perfect. Seit rund zehn Jahren in Webdesign, Webentwicklung und SEO tätig, entwickelt er heute Plattformen, KI-Anwendungen und individuelle Software. Creator Studio hat er von der Datenbank bis zur Oberfläche selbst umgesetzt.",
  promise: "Bei Digital-Perfect arbeitest du direkt mit ihm: von der ersten Einschätzung über die Umsetzung bis zur laufenden Betreuung.",
  points: ["Konzeption, Entwicklung und SEO in einer Verantwortung", "Sechs eigene Plattformen im laufenden Betrieb", "Sitz in Linz, tätig für Unternehmen in ganz Österreich"],
};

// So läuft ein Projekt ab. Beschreibung der Arbeitsweise, keine Zusage zu Fristen, Preisen oder Umfang.
export const WAYS = [
  { title: "Gespräch", text: "Du schilderst Ziel, Ablauf und vorhandene Systeme. Das Erstgespräch ist kostenlos." },
  { title: "Konzept", text: "Wir halten fest, was gebaut wird, womit und in welcher Reihenfolge. Erst danach beginnt die Entwicklung." },
  { title: "Umsetzung", text: "Wir arbeiten in überschaubaren Schritten und zeigen dir Zwischenstände, bevor etwas online geht." },
  { title: "Betrieb", text: "Auf Wunsch betreuen wir das System weiter: Wartung, Erweiterungen und Sichtbarkeit." },
] as const;

/** Anliegen im Kontaktformular: Mit der Anfrage wird der volle Text gespeichert, auf der Seite steht der kurze. */
export const INTERESTS = [
  { value: "Individuelle Software oder App", label: "Software oder App" },
  { value: "Onlineshop (Shopify, E-Commerce)", label: "Onlineshop" },
  { value: "Plattform oder Portal", label: "Plattform oder Portal" },
  { value: "Webdesign oder Webentwicklung", label: "Website" },
  { value: "KI-Automatisierung & KI-Agenten", label: "KI-Automatisierung" },
  { value: "SEO & lokale Sichtbarkeit", label: "SEO" },
  { value: "KI-Sichtbarkeit (GEO)", label: "KI-Sichtbarkeit" },
  { value: "Technische SEO", label: "Technische SEO" },
  { value: "Creator Studio: Pilotzugang", label: "Creator Studio" },
  { value: "Etwas anderes", label: "Etwas anderes" },
] as const;
export type Interest = (typeof INTERESTS)[number]["value"];

// Vorschaubild, wenn eine der Premium-Seiten geteilt wird (1200 × 630, aus dem Standbild des ersten Hero-Films).
export const SHARE_IMAGE = "/media/studio/share-creator-studio.jpg";
