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

/** Ein Kapitel des Hero: eine Plattform aus dem eigenen Portfolio, ihr Fenster im Raum und die Stelle im Film, an der sie an der Reihe ist. */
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
  "media-bro": { title: "Media-Bro", what: "Magazin für KI und digitale Praxis", short: "KI-Magazin", host: "media-bro.de", ...shots("media-bro"), light: "120, 240, 180", deep: 1 },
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
    chapter("media-bro", 29.708, 30.125, [1, 2.2]),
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
    chapter("media-bro", 24.875, 25.292, [1, 2.2]),
  ],
};

/** Steht im Hero über der Kapitelsteuerung: Was dort zu sehen ist, gehört uns. */
export const HERO_OWN = { long: "Unser eigenes Portfolio", short: "Unser Portfolio" } as const;
export const HERO_NOTE = "Filme KI-generiert in Creator Studio, die Figuren sind fiktiv. Fenster: Ansichten unserer Plattformen.";

/** Das Fenster, das am Rechner aus dem Hero in die Projektbühne fährt: Creator Studio, unser Hauptprojekt. */
export const HERO_DOCK = { host: "Creator Studio", ...shots("creator-studio"), light: "255, 190, 130" };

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
      clip("maria-studio", "Lachen im Studio"),
      clip("maria-cafe", "Cappuccino am Fenster"),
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

// Die fünf bestätigten Referenzbilder von Maria aus Creator Studio: An ihnen orientiert sich jede neue Szene.
export const MARIA_REFS = [
  { id: "haupt", label: "Hauptbild", src: `${M}/maria-ref-haupt.webp` },
  { id: "frontal", label: "Frontal", src: `${M}/maria-ref-frontal.webp` },
  { id: "dreiviertel", label: "Dreiviertel", src: `${M}/maria-ref-dreiviertel.webp` },
  { id: "seite", label: "Seite", src: `${M}/maria-ref-seite.webp` },
  { id: "ganz", label: "Ganzkörper", src: `${M}/maria-ref-ganz.webp` },
] as const;

// Dieselbe Figur in neuen Szenen, nah genug, dass das Gesicht zu vergleichen ist.
export const MARIA_NEAR = [
  { id: "cafe", label: "Im Café", src: `${M}/maria-nah-cafe.webp` },
  { id: "gipfel", label: "Auf dem Gipfel", src: `${M}/maria-nah-gipfel.webp` },
  { id: "altstadt", label: "In der Altstadt", src: `${M}/maria-nah-altstadt.webp` },
  { id: "loft", label: "Nachts im Loft", src: `${M}/maria-nah-loft.webp` },
] as const;

// Eine Produktion aus vier Clips: zwei Szenen mit Maria, zwei freie Szenen. Geschnitten hat sie die Schnittfunktion von Creator Studio
// (Fassung 8b7bb3d, lokal ausgeführt), für das Web kleiner gerechnet.
export const PRODUCTION = {
  title: "Raus in die Berge",
  seconds: 12,
  film: `${V}/studio-schnitt.mp4`,
  poster: `${M}/studio-schnitt.webp`,
  scenes: [
    { id: "lachen", kind: "Mit Maria", title: "Maria lacht in die Kamera", thumb: `${M}/studio-szene-1.webp` },
    { id: "vulkan", kind: "Freie Szene", title: "Drohnenflug über den Vulkan", thumb: `${M}/studio-szene-2.webp` },
    { id: "gipfel", kind: "Mit Maria", title: "Maria dreht sich zum Sonnenaufgang", thumb: `${M}/studio-szene-3.webp` },
    { id: "alpen", kind: "Freie Szene", title: "Flug durch die Alpen", thumb: `${M}/studio-szene-4.webp` },
  ],
} as const;

// So arbeitest du im Studio: sieben Schritte, so wie die App sie anbietet (Fassung 8b7bb3d). Der Kalender plant nur, veröffentlicht wird
// nichts von selbst. Musik heißt: eigene Songs. Die Stimme wird unter das Video gelegt, sie bewegt keine Lippen.
export const STEPS = [
  {
    key: "creator",
    tab: "Creator",
    title: "Creator anlegen",
    text: "Du beschreibst deine Figur in eigenen Worten. Das Studio erstellt ein Hauptbild und vier weitere Ansichten. Diese fünf Bilder sind die Vorlage für alles, was danach entsteht.",
  },
  {
    key: "bilder",
    tab: "Bilder",
    title: "Neue Bilder derselben Person",
    text: "Du beschreibst Ort, Kleidung und Stimmung. Das Studio nimmt die Referenzbilder als Vorlage, deshalb erkennst du Maria in jeder Szene wieder.",
  },
  {
    key: "videos",
    tab: "Videos",
    title: "Aus dem Bild wird ein Video",
    text: "Ein fertiges Bild genügt als Start. Du wählst Länge und Format und siehst den Preis, bevor etwas entsteht.",
  },
  {
    key: "frei",
    tab: "Freie Szenen",
    title: "Freie Bilder und Videos ohne Creator",
    text: "Nicht jedes Motiv braucht eine Figur. Ein Satz genügt für ein Bild oder ein Video: eine Landschaft, ein Fahrzeug, ein Drohnenflug. Ein Video kann auch mit einem eigenen Bild starten.",
  },
  {
    key: "szenen",
    tab: "Produktion",
    title: "Szenen zu einer Produktion planen",
    text: "Du legst fest, was nacheinander passiert, und mischst Szenen mit deiner Figur und freie Szenen. Fehlt ein Clip, erstellt ihn das Studio auf Knopfdruck.",
  },
  {
    key: "autoschnitt",
    tab: "Autoschnitt",
    title: "Automatisch zusammenschneiden",
    text: "Sind alle Clips da, schneidet das Studio daraus das fertige Video. Auf Wunsch spricht die feste Stimme deiner Figur, dazu läuft eigene Musik. Das passiert auf dem Server, die Seite kannst du schließen.",
  },
  {
    key: "editor",
    tab: "Editor",
    title: "Feinschliff im Editor",
    text: "Wer mehr Kontrolle will, öffnet den Schnitt im Editor: kürzen, teilen, ordnen, mit Musik unterlegen und als MP4 exportieren. Fertige Videos lassen sich im Kalender vormerken.",
  },
] as const;

export const COST_POINTS = [
  { title: "Preis vor dem Start", text: "Jeder Auftrag zeigt vorab den geschätzten Betrag. Erst deine Bestätigung startet ihn." },
  { title: "Kein Aufschlag auf die KI", text: "Higgsfield rechnet deine Bilder und Videos direkt mit dir ab. Wir verdienen an der Software, nicht an deinen Aufträgen." },
  { title: "Feste Ausgabengrenzen", text: "Eine Grenze je Auftrag und ein Tagesbudget. Ist eine Grenze erreicht, startet das Studio keinen weiteren Auftrag." },
  { title: "Nichts läuft nach", text: "Ist ein Monatskontingent aufgebraucht, pausiert die Funktion bis zum nächsten Monat. Nachberechnet wird nichts." },
] as const;

// Die vier Bereiche auf der Startseite, Software zuerst und am größten. `proof` nennt Projekte, an denen sich die Leistung ansehen
// lässt (Kennung aus PROJECTS), `links` führen auf die bestehenden Leistungsseiten.
export const FIELDS = [
  {
    key: "software",
    title: "Individuelle Software & Apps",
    text: "Gibt es für deinen Ablauf kein passendes Werkzeug, entwickeln wir es: Datenbank, Schnittstellen und eine Oberfläche, die im Browser läuft, am Rechner wie am Telefon.",
    skills: ["Webanwendungen", "Datenbanken", "Individuelle Apps", "Dashboards", "SaaS-Lösungen", "Kundenportale", "Schnittstellen und API-Integrationen"],
    proof: ["creator-studio", "pv-lead-system", "sternencode"],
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

// Zwei Automatisierungen, die bei uns laufen, je fünf Stationen. Ablauf und Zeiten sind im Betrieb nachgesehen (26.12.2026): Der
// Facebook-Poster läuft als Szenario in Make, der Pinterest-Poster als eigener Dienst auf unserem Server. Beiträge und Pins darunter sind
// echt und öffentlich, die Texte der Beiträge gekürzt auf den Anfang. Zahl und Uhrzeiten der Pins wechseln, deshalb stehen sie hier nicht.
type AutoStep = { title: string; text: string; system: string };
export const AUTO_STATIONS = ["Start", "Quelle", "KI schreibt", "Prüfung", "Online"] as const;
export type Automation = {
  key: string;
  tab: string;
  rhythm: string;
  text: string;
  steps: readonly [AutoStep, AutoStep, AutoStep, AutoStep, AutoStep];
  resultTitle: string;
  results: readonly { image: string; alt: string; text?: string; when: string }[];
};
export const AUTOMATIONS: readonly Automation[] = [
  {
    key: "facebook",
    tab: "Facebook-Poster",
    rhythm: "Drei Beiträge am Tag",
    text: "Er macht aus Artikeln unseres Hundemagazins Pudel Schulz Beiträge für die Facebook-Seite von TierTarif.",
    steps: [
      { title: "Die Uhr löst aus", text: "Um 11, 17 und 20 Uhr. Der Ablauf legt selbst fest, was an der Reihe ist.", system: "Make" },
      { title: "Artikel holen", text: "Ein Ratgeber aus Pudel Schulz, mit Text, Bild und Link.", system: "WordPress" },
      { title: "Beitragstext entsteht", text: "Die KI liest den Artikel und schreibt daraus einen Text für Facebook.", system: "KI-Modell" },
      { title: "Regeln prüfen", text: "Stimmen Link, Bild und Länge? Fehlt etwas, geht der Beitrag nicht raus.", system: "Feste Regeln" },
      { title: "Beitrag geht online", text: "Mit Bild und Link auf der Seite von TierTarif. Der Verlauf wird gespeichert.", system: "Facebook" },
    ],
    resultTitle: "Drei Beiträge aus dem laufenden Betrieb",
    results: [
      { image: `${M}/post-aussie.webp`, alt: "Australian Shepherd auf einem Waldweg", text: "Du sitzt zu Hause auf dem Sofa, während dein Australian Shepherd jede Bewegung im Raum aufmerksam verfolgt.", when: "26.12.2026, 17 Uhr" },
      { image: `${M}/post-chihuahua.webp`, alt: "Chihuahua im Wohnzimmer", text: "Du gehst mit deinem Chihuahua spazieren und merkst schnell: An jeder Ecke gibt es etwas zu entdecken!", when: "25.12.2026, 17 Uhr" },
      { image: `${M}/post-rottweiler.webp`, alt: "Rottweiler auf einem Waldweg", text: "Freundlich, friedlich und anhänglich: So beschreibt der Rassestandard den Rottweiler.", when: "24.12.2026, 11 Uhr" },
    ],
  },
  {
    key: "pinterest",
    tab: "Pinterest-Poster",
    rhythm: "Mehrere Pins am Tag",
    text: "Er baut aus denselben Artikeln fertige Pins, vom Text bis zum gestalteten Bild.",
    steps: [
      { title: "Die Uhr löst aus", text: "Über den Tag verteilt startet ein Lauf nach dem anderen. Zuerst prüft der Dienst, ob alles bereit ist.", system: "Eigener Server" },
      { title: "Artikel wählen", text: "An der Reihe ist der Ratgeber, der am längsten nicht beworben wurde.", system: "WordPress" },
      { title: "Text und Bild entstehen", text: "Die KI schreibt den Text und wählt das Bild. Daraus wird ein Pin in einer von sechs Gestaltungen.", system: "Claude" },
      { title: "Schlussredaktion", text: "Jede Zahl muss im Artikel stehen. Dann prüft ein zweiter KI-Durchgang den fertigen Pin.", system: "Regeln und Claude" },
      { title: "Pin geht online", text: "Erledigt ist der Lauf erst, wenn der Pin auf Pinterest öffentlich zu sehen ist.", system: "Pinterest" },
    ],
    resultTitle: "Sechs Pins aus dem laufenden Betrieb",
    results: [
      { image: `${M}/pin-1.webp`, alt: "Pin: Verstanden hat er es, er diskutiert nur", when: "25.12.2026" },
      { image: `${M}/pin-2.webp`, alt: "Pin: Moment, hier riecht es spannend", when: "26.12.2026" },
      { image: `${M}/pin-3.webp`, alt: "Pin: Der Brei braucht noch, der Hund wartet", when: "26.12.2026" },
      { image: `${M}/pin-4.webp`, alt: "Pin: Erst mal gucken, wer da klingelt", when: "24.12.2026" },
      { image: `${M}/pin-5.webp`, alt: "Pin: Nur ein Scheibchen? Da fehlt doch was", when: "26.12.2026" },
      { image: `${M}/pin-6.webp`, alt: "Pin: Und der Schönste ist natürlich deiner", when: "24.12.2026" },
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
 * Projekte in der Reihenfolge der Projektbühne, Creator Studio als Hauptprojekt zuerst. Zwei Arten: eigene Plattformen und
 * Kundenprojekte (Einteilung von Markus Schulz, 26.12.2026). Umfang, Anteil und Technik sind am Code, an den Unterlagen oder auf der
 * Seite selbst nachgeprüft; `share` nennt auch, was von anderen kommt.
 */
export type ProjectGroup = "own" | "client";
export type Project = {
  id: string;
  name: string;
  /** Steht in der Leiste des Fensters. */
  host: string;
  kind: string;
  group: ProjectGroup;
  /** Echte Ansicht (1280 × 800, 720 × 450 und 300 × 188). */
  shot: string;
  shotSmall: string;
  shotTiny: string;
  /** Farben aus der Ansicht, als „R, G, B“: Schein der Fläche und Licht auf dem Fenster. */
  glow: string;
  light: string;
  /** Nur bei öffentlichen Seiten. */
  href?: string;
  /** Welche Aufgabe das Projekt löst. */
  problem: string;
  built: readonly string[];
  share: string;
  tech: readonly string[];
  /** Vorauswahl im Kontaktformular, wenn jemand etwas Ähnliches sucht. */
  interest: Interest;
};

const views = (file: string) => ({ ...shots(file), shotTiny: `${M}/system-${file}-300.webp` });

export const PROJECTS: readonly Project[] = [
  {
    id: "creator-studio",
    name: "Creator Studio",
    host: "Creator Studio",
    kind: "Software für KI-Content",
    group: "own",
    ...views("creator-studio"),
    glow: "255, 107, 44",
    light: HERO_DOCK.light,
    href: "/creator-studio",
    problem: "KI-Figuren sehen von Bild zu Bild schnell anders aus. Creator Studio hält sie über feste Referenzbilder wiedererkennbar und schneidet aus den Clips fertige Videos.",
    built: ["KI-Figuren mit fünf festen Ansichten", "Bilder und Videos, mit Figur oder ganz frei", "Automatischer Schnitt und eigener Editor", "Arbeitsbereiche, Rollen und Kostengrenzen"],
    share: "Konzept, Gestaltung, Entwicklung und Betrieb. Die KI-Modelle kommen von externen Anbietern.",
    tech: ["TypeScript", "Node.js", "PostgreSQL", "KI-Schnittstellen"],
    interest: "Creator Studio: Pilotzugang",
  },
  {
    id: "rank-scout",
    name: "RankScout",
    host: "rank-scout.com",
    kind: "Vergleichsportal für Versicherungen, Finanzen und Energie",
    group: "own",
    ...views("rank-scout"),
    glow: "46, 96, 255",
    light: "110, 160, 255",
    href: "https://rank-scout.com",
    problem: "Wer Strom, Kredit oder Versicherung vergleichen will, sucht sonst auf vielen einzelnen Seiten. RankScout bündelt Vergleiche und Rechner an einem Ort.",
    built: ["Vergleichsseiten aus einer gemeinsamen Datenbank", "Verwaltung für Inhalte, Weiterleitungen und Anfragen", "Fertig ausgelieferte Seiten für Suchmaschinen", "Forum für Rückfragen"],
    share: "Konzept, Entwicklung und Betrieb",
    tech: ["React", "TypeScript", "Supabase"],
    interest: "Plattform oder Portal",
  },
  {
    id: "tiertarif",
    name: "TierTarif",
    host: "tiertarif.com",
    kind: "Portal für Tierversicherungen",
    group: "own",
    ...views("tiertarif-rechnung"),
    glow: "24, 128, 108",
    light: "255, 214, 170",
    href: "https://tiertarif.com",
    problem: "Was eine Tierversicherung zahlt, steht im Kleingedruckten. TierTarif rechnet an Beispielen vor, welcher Betrag am Halter hängen bleibt.",
    built: ["Beispielrechnung nach Gebührensatz", "Ratgeber für Hund, Katze und Pferd", "Vergleiche zu Wartezeit und Jahresgrenze", "Fertig ausgelieferte Seiten für Suchmaschinen"],
    // Der Tarifrechner auf tiertarif.com ist von einem externen Anbieter eingebunden, er ist keine eigene Entwicklung.
    share: "Konzept, Gestaltung, Entwicklung und Betrieb. Den Tarifrechner liefert ein externer Anbieter.",
    tech: ["React", "TypeScript", "Supabase"],
    interest: "Plattform oder Portal",
  },
  {
    id: "pudel-schulz",
    name: "Pudel Schulz",
    host: "pudelschulz.de",
    kind: "Hundemagazin",
    group: "own",
    ...views("pudel-schulz"),
    glow: "206, 142, 38",
    light: "255, 214, 150",
    href: "https://pudelschulz.de",
    problem: "Hundehalter suchen Antworten zu Gesundheit, Futter und Erziehung. Das Magazin ordnet sie nach Themen und versorgt nebenbei unsere Social-Media-Poster mit Stoff.",
    built: ["Magazin für alle Rassen", "Suche über alle Beiträge", "Rechner für den Alltag mit Hund", "Automatische Beiträge für Facebook und Pinterest"],
    share: "Konzept, Aufbau, Inhalte und Betrieb",
    tech: ["WordPress", "Make", "KI-Schnittstellen"],
    interest: "KI-Automatisierung & KI-Agenten",
  },
  {
    id: "media-bro",
    name: "Media-Bro",
    host: "media-bro.de",
    kind: "Magazin für KI und digitale Praxis",
    group: "own",
    ...views("media-bro"),
    glow: "128, 178, 32",
    light: "206, 240, 120",
    href: "https://media-bro.de",
    problem: "KI-Werkzeuge ändern sich schnell. Das Magazin erklärt sie mit Quellen und nennt das Datum der letzten Prüfung.",
    built: ["Eigenes WordPress-Theme", "Eigenes Plugin für die Inhalte", "Testumgebung und Auslieferung über Git"],
    share: "Konzept, Gestaltung, Entwicklung und Betrieb",
    tech: ["WordPress", "PHP", "Docker"],
    interest: "Webdesign oder Webentwicklung",
  },
  {
    // Ohne Verweis: Die Demo ist nicht öffentlich freigegeben (Stand 26.12.2026).
    id: "pv-lead-system",
    name: "PV Lead System",
    host: "PV Lead System",
    kind: "Rechner und Anfragen für Photovoltaik",
    group: "own",
    ...views("pv-system"),
    glow: "30, 160, 88",
    light: "255, 200, 120",
    problem: "Wer eine Photovoltaikanlage plant, will zuerst eine Größenordnung. Die Rechner liefern sie sofort und geben die Eckdaten mit der Anfrage weiter.",
    built: ["Rechner für Anlage, Speicher und Stromkosten", "Förder-Check und Anfrageformular", "Verwaltung mit Anfragen und Auswertung"],
    share: "Konzept und Entwicklung",
    tech: ["React", "TypeScript", "Supabase"],
    interest: "Individuelle Software oder App",
  },
  {
    id: "sternencode",
    name: "Sternencode",
    host: "sternencode.de",
    kind: "Persönliche Horoskope als PDF",
    group: "client",
    ...views("sternencode"),
    glow: "124, 84, 232",
    light: "214, 170, 255",
    href: "https://sternencode.de",
    problem: "Jeder Report entsteht für eine Person neu. Sternencode erledigt den Weg von der Bestellung bis zum fertigen PDF automatisch.",
    built: ["Neun Reports und drei Pakete", "Bestellung und Bezahlung online", "Versand von PDF und Rechnung per E\u2011Mail", "Eigene Verwaltung"],
    share: "Konzept, Gestaltung, Entwicklung und technischer Betrieb. Die astrologische Berechnung kommt über eine externe Schnittstelle.",
    tech: ["React", "TypeScript", "Express", "Stripe"],
    interest: "Individuelle Software oder App",
  },
  {
    id: "mm-pools",
    name: "M&M Pools",
    host: "mmpool.at",
    kind: "Onlineshop für Pools und Zubehör",
    group: "client",
    ...views("mm-pool"),
    glow: "18, 134, 186",
    light: "170, 226, 255",
    href: "https://mmpool.at",
    problem: "Ein großes Sortiment braucht klare Wege. Gestaltung, Menü und Kategorien führen jetzt schneller zum passenden Produkt.",
    built: ["Gestaltung und Navigation des Shops", "Kategorien bereinigt, mit Weiterleitungen", "Titel, Beschreibungen und strukturierte Daten"],
    share: "Gestaltung, Struktur und Suchmaschinen\u00adoptimierung",
    tech: ["Shopify", "Liquid"],
    interest: "Onlineshop (Shopify, E-Commerce)",
  },
  {
    id: "seedsnmore",
    name: "SeedsnMore",
    host: "seedsnmore.at",
    kind: "Onlineshop für Pflanzenbedarf",
    group: "client",
    ...views("seedsnmore"),
    glow: "178, 146, 60",
    light: "255, 226, 160",
    href: "https://seedsnmore.at",
    problem: "Neue Produkte von Hand anzulegen kostet Zeit. Ein eigenes Importwerkzeug bereitet sie vor, online gehen sie erst nach der Freigabe.",
    built: ["Import über die Schnittstelle des Shops", "Testlauf mit einem Produkt vor dem vollen Import", "Preisabgleich und Protokoll"],
    share: "Entwicklung des Importwerkzeugs",
    tech: ["WooCommerce", "REST-API", "Node.js"],
    interest: "Onlineshop (Shopify, E-Commerce)",
  },
  {
    id: "kraftstamm",
    name: "Kraftstamm",
    host: "kraftstamm.at",
    kind: "Onlineshop, Österreich",
    group: "client",
    ...views("kraftstamm"),
    glow: "34, 140, 84",
    light: "190, 240, 200",
    href: "https://kraftstamm.at",
    problem: "Käufer suchen nach Sorte und Größe. Eigene Bausteine im Shop führen sie in wenigen Schritten zum passenden Artikel.",
    built: ["Größenauswahl, Sorten- und Bestandsliste", "Regionale Seiten", "Technische und inhaltliche SEO"],
    share: "Entwicklung der Shop-Bausteine und Suchmaschinen\u00adoptimierung",
    tech: ["Shopify", "Liquid"],
    interest: "Onlineshop (Shopify, E-Commerce)",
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

export const GROUPS = [
  { key: "own", title: "Eigene Plattformen", one: "Eigene Plattform" },
  { key: "client", title: "Kundenprojekte", one: "Kundenprojekt" },
] as const satisfies readonly { key: ProjectGroup; title: string; one: string }[];

/**
 * Wie alles zusammenhängt (Grafik unter der Projektbühne). Nur Verbindungen, die nachgesehen sind (26.12.2026): Verweise zwischen den
 * Seiten, die Abläufe der beiden Poster und wo eine Anwendung läuft. `links` nennt die verbundenen Bausteine, `text` erklärt sie.
 */
export type SystemNode = { id: string; name: string; line: string; text: string; links: readonly string[] };
export const HEAD_NODE: SystemNode = {
  id: "digital-perfect",
  name: "Digital-Perfect",
  line: "Markus Schulz entwickelt, prüft und gibt frei",
  text: "Hier läuft alles zusammen: Konzept, Entwicklung, Prüfung und Betrieb. Jedes Projekt hängt an diesem Punkt, und jede Änderung geht über Markus.",
  links: PROJECTS.map((project) => project.id),
};
const PROJECT_NOTES: Record<string, Omit<SystemNode, "id" | "name">> = {
  "creator-studio": { line: "Software für KI-Content", text: "Unser Hauptprojekt hängt direkt an Digital-Perfect. Die Filme und KI-Bilder auf dieser Website sind darin entstanden. Es läuft auf dem eigenen Server, mit eigener Datenbank.", links: ["digital-perfect", "agenten", "server", "daten"] },
  "rank-scout": { line: "Vergleichs\u00adportal", text: "Das Vergleichsportal läuft als eigene Anwendung auf unserem Server, mit eigener Datenbank und eigener Verwaltung.", links: ["digital-perfect", "server", "daten"] },
  tiertarif: { line: "Tier\u00adversicherungen", text: "TierTarif bekommt Besucher aus zwei Richtungen: Pudel Schulz verlinkt passende Vergleiche, und der Facebook-Poster schreibt für die Facebook-Seite von TierTarif.", links: ["digital-perfect", "pudel-schulz", "facebook", "server", "daten"] },
  "pudel-schulz": { line: "Hunde\u00admagazin", text: "Das Magazin ist die Quelle für beide Poster. Aus einem Ratgeber werden ein Beitrag auf Facebook und ein Pin auf Pinterest, passende Vergleiche verlinkt es auf TierTarif.", links: ["digital-perfect", "tiertarif", "facebook", "pinterest", "wordpress"] },
  "media-bro": { line: "KI-Magazin", text: "Das Magazin läuft mit eigenem Theme und Plugin auf unserem Server. Neue Fassungen kommen über Git dorthin.", links: ["digital-perfect", "server"] },
  "pv-lead-system": { line: "Photovoltaik\u00adrechner", text: "Rechner, Anfragen und Verwaltung für Photovoltaik, als eigenes System entwickelt.", links: ["digital-perfect"] },
  sternencode: { line: "Horoskope als PDF", text: "Bestellung, Bezahlung und Versand der Reports laufen automatisch, als eigene Anwendung auf unserem Server.", links: ["digital-perfect", "server"] },
  "mm-pools": { line: "Poolshop", text: "Der Shop läuft auf Shopify. Von uns kommen Gestaltung, Struktur und Suchmaschinen\u00adoptimierung.", links: ["digital-perfect", "shops"] },
  seedsnmore: { line: "Pflanzen\u00adbedarf", text: "Unser Importwerkzeug legt neue Produkte im WooCommerce-Shop als Entwurf an. Online gehen sie erst nach der Freigabe.", links: ["digital-perfect", "import", "shops"] },
  kraftstamm: { line: "Onlineshop", text: "Der Shop läuft auf Shopify. Von uns kommen eigene Bausteine und Suchmaschinen\u00adoptimierung.", links: ["digital-perfect", "shops"] },
};
export const PROJECT_NODES: readonly SystemNode[] = PROJECTS.map((project) => ({ id: project.id, name: project.name, ...PROJECT_NOTES[project.id] }));
export const AGENT_NODES: readonly SystemNode[] = [
  { id: "facebook", name: "Facebook-Poster", line: "Drei Beiträge am Tag", text: "Nimmt einen Ratgeber aus Pudel Schulz, lässt den Text von der KI schreiben und postet ihn auf der Seite von TierTarif.", links: ["pudel-schulz", "tiertarif"] },
  { id: "pinterest", name: "Pinterest-Poster", line: "Mehrere Pins am Tag", text: "Macht aus Ratgebern von Pudel Schulz fertige Pins. Ein Agent schreibt, ein zweiter prüft.", links: ["pudel-schulz", "server"] },
  { id: "agenten", name: "Entwickler-Agenten", line: "Code, Tests und Prüfungen", text: "KI-Agenten schreiben Code und Tests für unsere Systeme. Markus prüft jede Änderung und gibt sie von Hand frei.", links: ["digital-perfect", "creator-studio"] },
  { id: "import", name: "Produktimport", line: "Neue Artikel als Entwurf", text: "Bereitet Produkte für SeedsnMore vor. Veröffentlicht wird erst nach der Freigabe.", links: ["seedsnmore"] },
];
export const SERVER_NODES: readonly SystemNode[] = [
  { id: "server", name: "Eigener Server", line: "Jede Anwendung für sich", text: "Hier laufen diese Website, Creator Studio, RankScout, TierTarif, Media-Bro, Sternencode und der Pinterest-Poster, jede Anwendung getrennt von den anderen.", links: ["digital-perfect", "creator-studio", "rank-scout", "tiertarif", "media-bro", "sternencode", "pinterest"] },
  { id: "daten", name: "Eigene Datenbanken", line: "Je Projekt eine eigene", text: "Diese Website, Creator Studio, RankScout und TierTarif haben je eine eigene Datenbank. Die Daten bleiben getrennt.", links: ["digital-perfect", "creator-studio", "rank-scout", "tiertarif"] },
  { id: "wordpress", name: "WordPress.com", line: "Heimat von Pudel Schulz", text: "Das Hundemagazin läuft auf WordPress.com. Von dort holen sich beide Poster ihre Artikel.", links: ["pudel-schulz"] },
  { id: "shops", name: "Shopify und WooCommerce", line: "Die Shops unserer Kunden", text: "M&M Pools und Kraftstamm laufen auf Shopify, SeedsnMore auf WooCommerce.", links: ["mm-pools", "kraftstamm", "seedsnmore"] },
];

export const SYSTEM_NODES: readonly SystemNode[] = [HEAD_NODE, ...PROJECT_NODES, ...AGENT_NODES, ...SERVER_NODES];

// Für die Seite „Referenzen“: Dort stehen nur Projekte, die öffentlich erreichbar sind.
type PublicProject = Project & { href: string };
const isPublic = (project: Project): project is PublicProject => Boolean(project.href);
export const OWN_PLATFORMS = PROJECTS.filter((project) => project.group === "own").filter(isPublic);
export const CLIENT_PROJECTS = PROJECTS.filter((project) => project.group === "client").filter(isPublic);
// Drei Ansichten für den Fächer im Kopf der Unterseiten.
export const FAN_PROJECTS = ["rank-scout", "tiertarif", "media-bro"].map(projectOf);

// Wortlaut nach den Vorgaben von Markus Schulz vom 26.12.2026.
export const FOUNDER = {
  name: "Markus Schulz",
  role: "Gründer, Digital-Perfect",
  // Eine Aufnahme in drei Zuschnitten: ganz für breite Fenster, bis zur Hüfte für Telefon und Kontaktkarte, nur der Kopf für kleine Flächen.
  image: "/media/gruender/markus-schulz-digital-perfect.webp",
  portrait: "/media/gruender/markus-schulz-digital-perfect-portrait.webp",
  avatar: "/media/gruender/markus-schulz-digital-perfect-kopf.webp",
  // Der Hinweis gehört überall dazu, wo das Bild groß zu sehen ist.
  note: "Porträt mit KI erstellt",
  text: "Markus Schulz ist Entwickler, SEO-Spezialist und Gründer von Digital-Perfect und vielen weiteren Projekten.",
  quote: [
    "Für ein paar kleine Funktionen habe ich früher Wochen gebraucht, alles von Hand. Heute bin ich eine Ein-Mann-Armee mit zwei Händen voll guter KI-Agenten, und gemeinsam setzen wir dasselbe wesentlich schneller um.",
    "Dass der Großteil mit KI entsteht, streite ich gar nicht ab. Sie ist bei mir aber Werkzeug und nicht Entscheider: Jede Änderung prüfe ich selbst und gebe sie von Hand frei.",
    "Hier stehen vor allem unsere eigenen Projekte und ein paar engere Kunden. Die meisten arbeiten mit uns im Hintergrund, darunter richtig große Player mit Riesenprojekten. Die haben es nicht nötig, auf unserer Website zu stehen. Sie arbeiten mit uns, weil wir uns auskennen und Systeme mit Wirkung bauen. Dir zeige ich deshalb unsere eigenen: Daran siehst du, wie ich und meine Agenten arbeiten.",
  ],
  points: ["10+ eigene Plattformen im laufenden Live-Betrieb", "Konzept, Entwicklung und SEO in einer Verantwortung", "Direkter Draht zu Markus, vom ersten Gespräch bis zum Betrieb", "Sitz in Linz, tätig für Unternehmen in ganz Österreich"],
};

// So läuft ein Projekt ab. Beschreibung der Arbeitsweise, keine Zusage zu Fristen, Preisen oder Umfang.
export const WAYS = [
  { title: "Gespräch", text: "Du schilderst Ziel, Ablauf und vorhandene Systeme. Das Erstgespräch ist kostenlos." },
  { title: "Konzept", text: "Wir halten fest, was gebaut wird, womit und in welcher Reihenfolge. Erst danach beginnt die Entwicklung." },
  { title: "Umsetzung", text: "Wir arbeiten in überschaubaren Schritten und zeigen dir Zwischenstände, bevor etwas online geht." },
  { title: "Betrieb", text: "Auf Wunsch betreuen wir das System weiter: Wartung, Erweiterungen und Sichtbarkeit." },
] as const;

/**
 * Beschriftung von drei Kundenstimmen nach Vorgabe von Markus Schulz (26.12.2026), erkannt am Anfang des Textes. Führt die
 * Einstellung home_testimonials dieselben Namen, kann die Liste entfallen.
 */
export const VOICE_LABELS = [
  { starts: "Digital-Perfect betreut uns seit mehreren Monaten", name: "Kunde aus der Unternehmensberatung", role: "Webdesign & SEO" },
  { starts: "Wir werden seit über 1,5 Jahren von Markus betreut", name: "Stephanie Eisenhuber", role: "KRAFTSTAMM" },
  { starts: "Die Zusammenarbeit für unser neues Logo", name: "Firmenkunde", role: "Logo & Website" },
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
