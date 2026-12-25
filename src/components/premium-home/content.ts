// Inhalte der Premium-Seiten. Nur belegte Aussagen: Funktionsumfang und Modelle stammen aus der
// Creator-Studio-Dokumentation (README, PROJEKTSTATUS), die Leistungen aus der Strategie von Digital-Perfect.
// Nicht behauptet werden: Kundenzahlen, Lip-Sync, automatisches Veröffentlichen, Ranking- oder Rechtsgarantien.

export const STUDIO_URL = "https://studio.digital-perfect.com";

// hint: die Zeile unter dem Eintrag im mobilen Menü.
export const NAV_LINKS = [
  { label: "Leistungen", href: "/leistungen", hint: "Web, SEO, KI und Automatisierung" },
  { label: "Creator Studio", href: "/creator-studio", hint: "Unsere Plattform für KI-Content" },
  { label: "Referenzen", href: "/projekte", hint: "Eigene Plattformen und Kundenprojekte" },
  { label: "Kontakt", href: "/kontakt", hint: "Direkter Kontakt zum Gründer" },
] as const;

// Google-Unternehmensprofil von Digital-Perfect, abgelesen am 28.11.2026. Die Zahlen stehen mit Datum auf der Seite und
// werden von Hand nachgezogen; einzelne Bewertungen zitiert die Seite nicht.
export const GOOGLE_PROFILE = {
  rating: "5,0",
  count: 24,
  asOf: "November 2026",
  url: "https://www.google.com/maps?cid=10718064922531300750",
} as const;

// Modellfamilien, die Creator Studio über die Higgsfield-API anspricht (README, Auswahl).
export const MODEL_FAMILIES = [
  "Kling v3.0",
  "Seedance 2.5",
  "MiniMax h3",
  "Soul V2",
  "Ideogram v4.0",
  "Grok Imagine Image 2.0",
  "Qwen Image 3",
  "Z-Image Turbo",
] as const;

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

/** Ein Kapitel des Hero: eine eigene Plattform, ihr Fenster im Raum und die Stelle im Film, an der sie vorn steht. */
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
  /** Licht aus dem Film auf dem Fenster: warme und kalte Farbe als „R, G, B“. */
  light: readonly [string, string];
  /** Helle Szene: So stark (0 bis 1) wird der Film am Rechner hinter dem Text zusätzlich abgedunkelt. */
  deep?: number;
  /** In diesem Kapitel füllt der Film die Bühne, und die Fenster treten zur Seite. */
  full?: boolean;
  /** Freier Blick auf die Landschaft: So viele Sekunden vor und nach `cue` stehen keine Fenster davor. */
  open?: readonly [number, number];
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

// Die Ansichten der vier Portale sind Aufnahmen ihrer Startseiten vom 25.12.2026. Das Fenster von Creator Studio zeigt die
// echte Oberfläche der App (Fassung 8b7bb3d) mit unseren vier KI-Figuren.
export const systemShots = (id: string) => ({ shot: `${M}/system-${id}.webp`, shotSmall: `${M}/system-${id}-720.webp` });

// Die eigenen Plattformen im Hero, je eine pro Kapitel. Das Licht passt zur Szene, die am Rechner dahinter läuft.
const PLATFORMS = {
  "rank-scout": { title: "RankScout", what: "Vergleichsportal", host: "rank-scout.com", light: ["255, 118, 40", "80, 110, 190"] },
  tiertarif: { title: "TierTarif", what: "Portal für Tierversicherungen", short: "Tierversicherungen", host: "tiertarif.com", light: ["255, 212, 160", "120, 165, 190"] },
  "creator-studio": { title: "Creator Studio", what: "Software für KI-Content", short: "KI-Content", host: "Creator Studio", light: ["255, 190, 130", "70, 92, 160"], full: true },
  "pudel-schulz": { title: "Pudel Schulz", what: "Hundemagazin", host: "pudelschulz.de", light: ["236, 226, 190", "110, 140, 96"], deep: 0.7 },
  sternencode: { title: "Sternencode", what: "Horoskope als PDF", short: "Horoskope", host: "sternencode.de", light: ["120, 240, 180", "150, 104, 240"], deep: 1 },
} as const satisfies Record<string, Omit<Film, "id" | "shot" | "shotSmall" | "cue" | "start">>;

const chapter = (id: keyof typeof PLATFORMS, cue: number, start: number, more: Partial<Film> = {}): Film => ({ id, ...systemShots(id), ...PLATFORMS[id], cue, start, ...more });

/** Rechner, 1600 × 900: RankScout zuerst, dann TierTarif. Creator Studio hat mit drei Szenen das längste Kapitel. */
export const HERO_WIDE: Reel = {
  src: `${V}/hero-film-quer.mp4`,
  poster: `${M}/hero-film-quer.webp`,
  duration: 33.583,
  wrap: 33.208,
  films: [
    chapter("rank-scout", 0, 0, { open: [1.2, 1.8] }),
    chapter("tiertarif", 6.542, 6.958, { open: [1.2, 1.8] }),
    chapter("creator-studio", 13.458, 13.875),
    chapter("pudel-schulz", 24.708, 25.125),
    chapter("sternencode", 28.958, 29.375),
  ],
};

/** Telefon, 720 × 1280: Der Film beginnt mit Maria, die im Studio lacht. Danach folgen der Drohnenflug und der Flug durch die Alpen. */
export const HERO_TALL: Reel = {
  src: `${V}/hero-film-hoch.mp4`,
  poster: `${M}/hero-film-hoch.webp`,
  duration: 28.333,
  wrap: 27.958,
  films: [
    chapter("creator-studio", 0, 0, { light: ["255, 240, 224", "150, 160, 180"] }),
    chapter("rank-scout", 5.125, 5.542, { open: [0.7, 2.2] }),
    chapter("tiertarif", 12.042, 12.458, { open: [1.2, 2.2] }),
    chapter("pudel-schulz", 18.958, 19.375),
    chapter("sternencode", 23.458, 23.875),
  ],
};

export const HERO_NOTE = "Filme KI-generiert in Creator Studio, die Figuren sind fiktiv. Fenster: Ansichten unserer Plattformen.";

/** Kleine Filmkarte vor den Fenstern: ein Clip aus Creator Studio, am Telefon in der Fassung aus dem Bilderring. */
export const HERO_CARD = {
  who: "KI-Figur Maria Noelle",
  short: "KI-Figur Maria",
  poster: `${M}/maria-cafe-thumb.webp`,
  wide: `${V}/maria-cafe-card.mp4`,
  tall: `${V}/maria-cafe-ring.mp4`,
};

// Projektbühne der Startseite. Alle Ansichten sind Aufnahmen der echten Seiten vom 25.12.2026, die Themen stehen dort so in der
// Navigation. Die Szenen hinter den drei Karten sind dieselben wie in den Kapiteln des Hero-Films.
export const STAGE_VIEWS = {
  rankScout: `${M}/stage-rank-scout.webp`,
  rankScoutSmall: `${M}/stage-rank-scout-720.webp`,
  rankScoutLabel: "Ansichten von rank-scout.com: Übersicht aller Vergleiche, Startseite am Telefon und die Themen Versicherungen und Internet & Tarife",
  phone: `${M}/stage-rank-scout-tel.webp`,
  insurance: `${M}/stage-rank-scout-versicherungen.webp`,
  internet: `${M}/stage-rank-scout-internet.webp`,
  space: `${M}/stage-rank-scout-raum.webp`,
  spaceSmall: `${M}/stage-rank-scout-raum-m.webp`,
  tierTarifDog: `${M}/stage-tiertarif-hund.webp`,
  tierTarifDogSmall: `${M}/stage-tiertarif-hund-m.webp`,
  tierTarifLabel: "Ansichten von tiertarif.com: Startseite und die Seite zur Hundekrankenversicherung",
  // Für die Leistungskarten darunter: andere Seiten derselben Plattformen (720 × 450).
  starReports: `${M}/stage-sternencode-berichte.webp`,
  poodleGuides: `${M}/stage-pudel-schulz-magazin.webp`,
} as const;
export const STAGE_AREAS = {
  rankScout: ["Versicherungen", "Finanzen & Krypto", "Haus & Energie", "Internet & Tarife"],
  tierTarif: ["Hunde", "Katzen", "Pferde"],
} as const;
export const PLATFORM_CARDS = [
  { name: "Creator Studio", id: "creator-studio", scene: `${M}/stage-bergsee.webp`, light: "255, 190, 130" },
  { name: "Pudel Schulz", id: "pudel-schulz", scene: `${M}/stage-wasserfall.webp`, light: "236, 226, 190" },
  { name: "Sternencode", id: "sternencode", scene: `${M}/stage-polarlicht.webp`, light: "120, 240, 180" },
] as const;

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
    prompt: "Drohnenflug über einen aktiven Vulkan in der Dämmerung, glühende Lavaströme, Rauch von unten beleuchtet",
    src: `${V}/world-vulkan.mp4`,
    small: `${V}/world-vulkan-m.mp4`,
    poster: `${M}/world-vulkan.webp`,
    thumb: `${M}/world-vulkan-thumb.webp`,
  },
  {
    id: "alpen",
    title: "Alpen im Morgenlicht",
    prompt: "Drohnenflug über die Schweizer Alpen bei Sonnenaufgang, Gletscher, türkiser Bergsee, Nebel im Tal",
    src: `${V}/world-alpen.mp4`,
    small: `${V}/world-alpen-m.mp4`,
    poster: `${M}/world-alpen.webp`,
    thumb: `${M}/world-alpen-thumb.webp`,
  },
  {
    id: "wasserfall",
    title: "Wasserfall im Canyon",
    prompt: "Kamerafahrt um einen riesigen Wasserfall in einem moosgrünen Canyon, Gischt mit Regenbogen",
    src: `${V}/world-wasserfall.mp4`,
    small: `${V}/world-wasserfall-m.mp4`,
    poster: `${M}/world-wasserfall.webp`,
    thumb: `${M}/world-wasserfall-thumb.webp`,
  },
  {
    id: "polarlicht",
    title: "Polarlicht über dem Fjord",
    prompt: "Polarlichter in Grün und Violett über einem stillen Fjord, kleine rote Hütte mit warmem Licht",
    src: `${V}/world-polarlicht.mp4`,
    small: `${V}/world-polarlicht-m.mp4`,
    poster: `${M}/world-polarlicht.webp`,
    thumb: `${M}/world-polarlicht-thumb.webp`,
  },
  {
    id: "planet",
    title: "Filmszene: Roter Planet",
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

// Die vier Bereiche auf der Startseite. Software steht zuerst; eigene Produkte zeigt die Projektbühne darüber. Der Beleg nennt, was
// in der Karte zu sehen ist. `short` ist die Fassung für Telefone.
export const FIELDS = [
  { key: "software", title: "Individuelle Software und SaaS-Lösungen", text: "Web-Anwendungen, Portale, SaaS-Produkte und Schnittstellen, wenn es für deinen Ablauf kein passendes Werkzeug gibt.", short: "Web-Anwendungen, Portale, SaaS und Schnittstellen.", proof: "Beleg: Creator Studio und Sternencode", href: "/webentwicklung", cta: "Software ansehen" },
  { key: "web", title: "Webdesign und Webentwicklung", text: "Websites und Onlineshops, die schnell laden, Vertrauen schaffen und Besucher zur Anfrage führen.", short: "Websites und Onlineshops, die zur Anfrage führen.", proof: "Beleg: Pudel Schulz und TierTarif", href: "/webdesign", cta: "Webdesign ansehen" },
  { key: "ki", title: "KI-Integration und Automatisierung", text: "KI-Agenten und Abläufe, die Routine erledigen und deine Systeme verbinden. Die Entscheidung triffst weiterhin du.", short: "KI-Agenten und Abläufe. Die Entscheidung bleibt bei dir.", proof: "Beleg: Beispielablauf direkt darunter", href: "/ki-automatisierung", cta: "KI-Automatisierung ansehen", ctaShort: "KI ansehen" },
  { key: "seo", title: "SEO und KI-Sichtbarkeit", text: "Technische SEO, Local SEO und Inhalte, damit dich Kunden bei Google und in KI-Antworten finden.", short: "Technische SEO, Local SEO und Inhalte.", proof: "Beleg: Ablauf unseres technischen Audits", href: "/seo", cta: "SEO ansehen" },
] as const;

// KI-Ablauf zum Ausprobieren: drei Beispiele mit erfundenen Daten, je fünf Stationen. Station 4 wartet immer auf einen Menschen.
type FlowStep = { title: string; text?: string; tags?: readonly string[] };
export const FLOW_STATIONS = ["Eingang", "KI liest", "KI bereitet vor", "Du entscheidest", "System erledigt"] as const;
export const FLOWS: readonly { key: string; tab: string; more?: string; steps: readonly [FlowStep, FlowStep, FlowStep, FlowStep, FlowStep] }[] = [
  {
    key: "anfrage",
    tab: "Anfrage",
    steps: [
      { title: "Anfrage über die Website", text: "„Wir brauchen eine neue Website mit Terminbuchung.“" },
      { title: "Thema erkannt", tags: ["Webdesign", "Terminbuchung", "Neukunde"] },
      { title: "Antwort als Entwurf", text: "Mit den passenden Rückfragen und einem Terminvorschlag." },
      { title: "Entwurf prüfen" },
      { title: "Versand und Ablage", text: "Antwort verschickt, Eintrag in Kundenverwaltung und Kalender." },
    ],
  },
  {
    key: "angebot",
    tab: "Angebot",
    steps: [
      { title: "Anfrage per E-Mail", text: "„Onlineshop, rund 80 Produkte, Start im Frühjahr.“" },
      { title: "Bedarf erkannt", tags: ["Onlineshop", "Produktimport", "Schulung"] },
      { title: "Angebot als Entwurf", text: "Aus deinen Textbausteinen und deiner Preisliste." },
      { title: "Preise und Umfang prüfen" },
      { title: "PDF und Erinnerung", text: "Angebot verschickt, Nachfassen im Kalender vorgemerkt." },
    ],
  },
  {
    key: "daten",
    tab: "Daten",
    more: "übertragen",
    steps: [
      { title: "Rechnung als PDF", text: "Kommt per E-Mail von einem Lieferanten." },
      { title: "Angaben erkannt", tags: ["Lieferant", "Betrag", "Fälligkeit"] },
      { title: "Buchungsvorschlag", text: "Konto und Steuersatz sind schon eingetragen." },
      { title: "Vorschlag prüfen" },
      { title: "Übertragung und Archiv", text: "In die Buchhaltung übernommen, PDF abgelegt." },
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

// Referenzen in zwei Gruppen: eigene Plattformen (wir entwickeln und betreiben sie selbst) und Kundenprojekte.
export const PROJECTS = [
  {
    name: "Creator Studio",
    host: "Creator Studio",
    kind: "Eigene Software für KI-Content",
    own: true,
    image: `${M}/hero-reel-wide.webp`,
    href: "/creator-studio",
    text: "Unsere eigene Plattform: KI-Figuren entwickeln, Bilder und Videos in Serie produzieren, schneiden und planen. Mit Arbeitsbereichen, Rollen und Kostenkontrolle.",
  },
  {
    name: "RankScout",
    host: "rank-scout.com",
    kind: "Vergleichsportal für Versicherungen, Finanzen und Energie",
    own: true,
    image: "/references/digital-perfect-referenz-rank-scout-vergleichsportal-fuer-versicherungen.webp",
    href: "https://rank-scout.com",
    text: "Plattform mit vielen Vergleichsseiten, die aus einer gemeinsamen Datenbasis entstehen und sich zentral pflegen lassen.",
  },
  {
    name: "TierTarif",
    host: "tiertarif.com",
    kind: "Vergleichsportal Tierversicherung",
    own: true,
    image: "/references/digital-perfect-referenz-tierversicherungs-vergleich-tiertarif-com.webp",
    href: "https://tiertarif.com",
    // Der Rechner auf tiertarif.com ist von einem externen Anbieter eingebunden, er ist keine eigene Entwicklung.
    text: "Ein Vergleichsportal mit redaktionellen Inhalten und sauberer Technik für Suchmaschinen. Den Tarifrechner liefert ein externer Anbieter.",
  },
  {
    name: "Pudel Schulz",
    host: "pudelschulz.de",
    kind: "Hundemagazin",
    own: true,
    image: "/references/digital-perfect-referenz-pudelschulz-de-hundemagazin.webp",
    href: "https://pudelschulz.de",
    text: "Ein Magazin rund um den Pudel: schnelle Seiten, klare Struktur, Inhalte im Mittelpunkt.",
  },
  {
    name: "Sternencode",
    host: "sternencode.de",
    kind: "Persönliche Horoskope als PDF",
    own: true,
    image: "/references/digital-perfect-referenz-sternencode-de-horoskope.webp",
    href: "https://sternencode.de",
    text: "Eine Plattform, die aus Geburtsdaten persönliche Astrologie-Reports berechnet und als PDF ausliefert, mit Bestellung und Bezahlung online.",
  },
  {
    name: "Kraftstamm",
    host: "kraftstamm.at",
    kind: "SEO-Projekt, Österreich",
    own: false,
    image: "/references/digital-perfect-seo-referenz-kraftstamm-oesterreich.webp",
    href: "https://kraftstamm.at",
    text: "Technische und inhaltliche Suchmaschinenoptimierung für einen österreichischen Anbieter.",
  },
] as const;

export type ProjectName = (typeof PROJECTS)[number]["name"];
export const projectOf = (name: ProjectName) => PROJECTS.find((project) => project.name === name) ?? PROJECTS[0];
export const OWN_PLATFORMS = PROJECTS.filter((project) => project.own);
export const CLIENT_PROJECTS = PROJECTS.filter((project) => !project.own);
// Drei Bildschirmfotos für den Fächer im Kopf der Unterseiten.
export const FAN_PROJECTS = PROJECTS.filter((project) => project.image.startsWith("/references/")).slice(0, 3);

export const FOUNDER = {
  name: "Markus Schulz",
  role: "Gründer, Digital-Perfect",
  image: "/markus-schulz-gruender-ceo-digital-perfect.webp",
  text: "Markus Schulz ist Entwickler, SEO-Spezialist und Gründer von Digital-Perfect. Seit rund zehn Jahren in Webdesign, Webentwicklung und SEO tätig, entwickelt er heute Plattformen, KI-Anwendungen und individuelle Software. Creator Studio hat er von der Datenbank bis zur Oberfläche selbst umgesetzt.",
  promise: "Bei Digital-Perfect arbeitest du direkt mit ihm: von der ersten Einschätzung über die Umsetzung bis zur laufenden Betreuung.",
  points: ["Konzeption, Entwicklung und SEO in einer Verantwortung", "Fünf eigene Plattformen im laufenden Betrieb", "Sitz in Linz, tätig für Unternehmen in ganz Österreich"],
};

export const INTEREST_OPTIONS = [
  "Webdesign oder Webentwicklung",
  "Onlineshop (Shopify, E-Commerce)",
  "Individuelle Software",
  "SEO & lokale Sichtbarkeit",
  "Technische SEO",
  "KI-Sichtbarkeit (GEO)",
  "KI-Automatisierung & KI-Agenten",
  "Creator Studio: Pilotzugang",
  "Etwas anderes",
] as const;

// Vorschaubild, wenn eine der Premium-Seiten geteilt wird (1200 × 630, aus dem Standbild des ersten Hero-Films).
export const SHARE_IMAGE = "/media/studio/share-creator-studio.jpg";
