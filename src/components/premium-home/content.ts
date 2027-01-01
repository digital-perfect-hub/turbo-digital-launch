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

// Google-Unternehmensprofil von Digital-Perfect, abgelesen am 31.12.2026. Die Zahlen stehen mit Datum auf der Seite und
// werden von Hand nachgezogen; die Kundenstimmen (VOICE_LABELS) sind daraus zitiert.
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

// Ansichten der Projekte: Aufnahmen der echten Seiten vom 31.12.2026, die von M&M Pools und Kraftstamm vom 26.12.2026. Verändert haben sich
// nur RankScout und TierTarif. Das Fenster von Creator Studio zeigt die echte Oberfläche der App (Stand 30.12.2026) mit unseren KI-Figuren, das
// von Kraftstamm den dort eingesetzten eigenen Baustein (der Shop selbst fragt zuerst nach dem Alter).
const shots = (file: string) => ({ shot: `${M}/system-${file}.webp`, shotSmall: `${M}/system-${file}-720.webp` });

/**
 * Eine Einstellung der Kamerafahrt durch ein Projektfenster: eine lange Aufnahme der Seite und die Stellen, an denen die Kamera hält. Maße
 * im Raster der Ansicht, sie zeigt 1280 × 800. `pin` bleibt dabei stehen, wie auf der echten Seite: Breite links, Höhe oben. Die erste
 * Einstellung beginnt mit der ruhenden Ansicht des Projekts, beide stammen aus derselben Aufnahme.
 */
export type Take = { shot: string; shotSmall: string; height: number; stops: readonly number[]; pin?: readonly [number, number] };
const take = (file: string, height: number, stops: readonly number[], pin?: Take["pin"]): Take => ({ shot: `${M}/fahrt-${file}-2026-12.webp`, shotSmall: `${M}/fahrt-${file}-2026-12-960.webp`, height, stops, pin });
const resting = (file: string): Take => ({ shot: `${M}/system-${file}.webp`, shotSmall: `${M}/system-${file}.webp`, height: 800, stops: [0] });
// Creator Studio in vier Bildern: Creator, Bibliothek, Schnitt, Kalender. Echte Oberfläche (Stand 30.12.2026), gefüllt mit unseren KI-Figuren.
const STUDIO_FILM: readonly Take[] = [
  resting("creator-studio-2026-12"),
  take("creator-studio-bibliothek", 1420, [0, 620], [220, 50]),
  resting("creator-studio-schnitt-2026-12"),
  take("creator-studio-kalender", 1000, [0, 200], [220, 50]),
];

// Die eigenen Plattformen im Hero, je eine pro Kapitel. Das Licht passt zur Szene, die dahinter läuft.
const PLATFORMS = {
  "rank-scout": { title: "RankScout", what: "Vergleichsportal", host: "rank-scout.com", ...shots("rank-scout-2026-12"), light: "255, 118, 40" },
  tiertarif: { title: "TierTarif", what: "Portal für Tierversicherungen", short: "Tierversicherungen", host: "tiertarif.com", ...shots("tiertarif-2026-12"), light: "255, 212, 160" },
  "creator-studio": { title: "Creator Studio", what: "Software für KI-Content", short: "KI-Content", host: "Creator Studio", ...shots("creator-studio-2026-12"), light: "255, 190, 130", full: true },
  "pudel-schulz": { title: "Pudel Schulz", what: "Hundemagazin", host: "pudelschulz.de", ...shots("pudel-schulz-2026-12"), light: "236, 226, 190", deep: 0.7 },
  "media-bro": { title: "Media-Bro", what: "Magazin für KI und digitale Praxis", short: "KI-Magazin", host: "media-bro.de", ...shots("media-bro-2026-12"), light: "120, 240, 180", deep: 1 },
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
export const HERO_DOCK = { host: "Creator Studio", ...shots("creator-studio-2026-12"), film: STUDIO_FILM, light: "255, 190, 130" };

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
    about: "Maria war unsere erste Figur: braunes, welliges Haar, blaue Augen, Sommersprossen. Ob im Café, auf dem Berggipfel oder im Fotostudio, du erkennst sie überall wieder.",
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
    about: "Laura hat langes schwarzes Haar und helle blaue Augen. Morgens Fitnessstudio, dann Büro, abends Strand, und es ist immer dieselbe Laura.",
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
    about: "Maya ist älter als Maria und Laura und steht für die ruhigeren Themen: Küche, Garten, ein gutes Buch.",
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
    about: "Leon ist zuletzt dazugekommen: kurzes dunkles Haar, graugrüne Augen, Dreitagebart. Figur, Referenzbilder und drei Szenen waren an einem Tag fertig.",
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
    text: "Du beschreibst deine Figur in eigenen Worten. Das Studio macht daraus ein Hauptbild und vier weitere Ansichten. Diese fünf Bilder sind die Vorlage für alles, was danach kommt.",
  },
  {
    key: "bilder",
    tab: "Bilder",
    title: "Neue Bilder derselben Person",
    text: "Du sagst, wo sie ist, was sie trägt und wie die Stimmung sein soll. Das Studio hält sich an die Referenzbilder, deshalb erkennst du Maria in jeder Szene wieder.",
  },
  {
    key: "videos",
    tab: "Videos",
    title: "Aus dem Bild wird ein Video",
    text: "Ein fertiges Bild reicht als Start. Du wählst Länge und Format und siehst den Preis, bevor es losgeht.",
  },
  {
    key: "frei",
    tab: "Freie Szenen",
    title: "Freie Bilder und Videos ohne Creator",
    text: "Es geht auch ganz ohne Figur. Ein Satz reicht für ein Bild oder ein Video: eine Landschaft, ein Auto, ein Drohnenflug. Ein Video kannst du auch mit einem eigenen Bild starten.",
  },
  {
    key: "szenen",
    tab: "Produktion",
    title: "Szenen zu einer Produktion planen",
    text: "Du legst fest, was nacheinander passiert, und mischst Szenen mit und ohne Figur. Fehlt ein Clip, erstellt ihn das Studio auf Knopfdruck.",
  },
  {
    key: "autoschnitt",
    tab: "Autoschnitt",
    title: "Automatisch zusammenschneiden",
    text: "Sind alle Clips da, schneidet das Studio daraus das fertige Video. Wenn du willst, spricht deine Figur mit ihrer festen Stimme, und dazu läuft deine eigene Musik. Das passiert auf dem Server, du kannst die Seite einfach zumachen.",
  },
  {
    key: "editor",
    tab: "Editor",
    title: "Feinschliff im Editor",
    text: "Willst du selbst ran, öffnest du den Schnitt im Editor: kürzen, teilen, umsortieren, Musik drunterlegen, als MP4 exportieren. Fertige Videos merkst du im Kalender vor.",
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
    text: "Gibt es für deinen Ablauf kein passendes Programm, bauen wir es: Datenbank, Schnittstellen und eine Oberfläche, die im Browser läuft, am Rechner genauso wie am Handy.",
    skills: ["Webanwendungen", "Datenbanken", "Individuelle Apps", "Dashboards", "SaaS-Lösungen", "Kundenportale", "Schnittstellen und API-Integrationen"],
    proof: ["creator-studio", "pv-lead-system", "sternencode"],
    links: [{ label: "Softwareentwicklung ansehen", href: "/webentwicklung" }],
  },
  {
    key: "ki",
    title: "KI-Entwicklung & Automatisierung",
    text: "Die KI liest, sortiert und bereitet vor, deine vorhandenen Systeme erledigen den Rest. Was am Ende rausgeht, entscheidet weiter dein Team.",
    skills: ["Individuelle KI-Anwendungen", "Automatisierte Geschäftsprozesse", "Dokumentenverarbeitung", "KI-Agenten", "Leadmanagement", "Systemübergreifende Automatisierungen"],
    proof: ["creator-studio", "seedsnmore"],
    links: [{ label: "KI-Automatisierung ansehen", href: "/ki-automatisierung" }],
  },
  {
    key: "plattformen",
    title: "Digitale Plattformen & E-Commerce",
    text: "Vergleichsportale, Affiliate-Magazine und Onlineshops, in denen Inhalte, Kunden und Zahlungen an einem Ort zusammenlaufen. Mehrere davon betreiben wir selbst.",
    skills: ["Vergleichsportale", "Affiliate-Plattformen", "Content-Plattformen", "Digitale Geschäftsmodelle", "Websites und Onlineshops", "Kunden- und Verwaltungsbereiche", "Zahlungs- und Buchungssysteme"],
    proof: ["rank-scout", "tiertarif", "mm-pools"],
    links: [{ label: "Webdesign", href: "/webdesign" }, { label: "Webentwicklung und Onlineshops", href: "/webentwicklung" }],
  },
  {
    key: "seo",
    title: "SEO & digitale Sichtbarkeit",
    text: "Die beste Website bringt nichts, wenn sie keiner findet. Wir arbeiten an Technik und Inhalten, damit du bei Google, in der lokalen Suche und in KI-Antworten auftauchst, und messen, was sich tut.",
    skills: ["Technische SEO", "KI-Sichtbarkeit", "Suchmaschinenoptimierung", "Local SEO", "Messbare Analyse und Weiterentwicklung"],
    proof: ["rank-scout", "kraftstamm"],
    links: [{ label: "SEO und Local SEO", href: "/seo" }, { label: "Technische SEO", href: "/technische-seo" }, { label: "KI-Sichtbarkeit", href: "/ki-sichtbarkeit" }],
  },
] as const;

// Drei Automatisierungen, die bei uns laufen, je fünf Stationen. Die Abläufe sind im Betrieb nachgesehen (26. und 31.12.2026): Der
// Facebook-Poster läuft als Szenario in Make, der Pinterest-Poster und der KI-Leitstand als eigene Dienste auf unserem Server.
type AutoStep = { title: string; text: string; system: string };
type Five<T> = readonly [T, T, T, T, T];
export type Automation = {
  key: string;
  /** Beschriftung zum Auswählen. Was hinter dem Strich steht, entfällt am Telefon. */
  tab: readonly [string, string?];
  rhythm: string;
  text: string;
  stations: Five<string>;
  steps: Five<AutoStep>;
  /** Steht ganz unten: was vereinfacht oder erfunden ist. */
  note: string;
};
// Zahl der Pins und „mehrere Accounts“ nach Angabe von Markus Schulz (31.12.2026), ebenso die Vorgabe, hier keine Themen und keine Seiten zu
// nennen, für die die Poster arbeiten. `day` ist ein Beispieltag. Die Uhrzeiten auf Facebook sind echt, die der Pins wechseln und sind hier
// nur verteilt.
export type Poster = Automation & {
  day: {
    /** Beschriftung in der Zeitleiste und darunter bei den Zahlen. */
    lane: string;
    title: string;
    count: string;
    unit: string;
    /** Hochgerechnet auf 30 Tage. */
    month: string;
    /** Uhrzeiten als Stunde des Tages, 13.5 ist halb zwei. */
    times: readonly number[];
  };
};
const POST_STATIONS = ["Start", "Quelle", "KI schreibt", "Prüfung", "Online"] as const;
const POST_NOTE = "Ablauf und Tag sind vereinfacht dargestellt. Die Uhrzeiten der Pins wechseln.";
export const POSTERS: readonly [Poster, Poster] = [
  {
    key: "facebook",
    tab: ["Facebook", "-Poster"],
    rhythm: "Drei Beiträge am Tag",
    text: "Der Facebook-Poster macht aus vorhandenen Artikeln fertige Beiträge, mit Text, Bild und Link.",
    stations: POST_STATIONS,
    note: POST_NOTE,
    steps: [
      { title: "Die Uhr löst aus", text: "Um 11, 17 und 20 Uhr. Was an der Reihe ist, sucht sich der Ablauf selbst aus.", system: "Make" },
      { title: "Artikel holen", text: "Ein fertiger Artikel, samt Text, Bild und Link.", system: "WordPress" },
      { title: "Beitrag schreiben", text: "Die KI liest den Artikel und schreibt daraus einen Text für Facebook.", system: "KI-Modell" },
      { title: "Regeln prüfen", text: "Stimmen Link, Bild und Länge? Fehlt etwas, geht der Beitrag nicht raus.", system: "Feste Regeln" },
      { title: "Beitrag geht online", text: "Mit Bild und Link. Der Ablauf merkt sich, was schon gelaufen ist.", system: "Facebook" },
    ],
    day: { lane: "Facebook", title: "Facebook", count: "3", unit: "Beiträge am Tag", month: "rund 90 im Monat", times: [11, 17, 20] },
  },
  {
    key: "pinterest",
    tab: ["Pinterest", "-Poster"],
    rhythm: "12 bis 18 Pins am Tag, pro Account",
    text: "Der Pinterest-Poster versorgt mehrere Accounts und baut jeden Pin selbst, vom Text bis zum gestalteten Bild.",
    stations: POST_STATIONS,
    note: POST_NOTE,
    steps: [
      { title: "Die Uhr löst aus", text: "Den ganzen Tag über startet ein Lauf nach dem anderen, sobald alles bereit ist.", system: "Eigener Server" },
      { title: "Artikel wählen", text: "An der Reihe ist der Artikel, der am längsten nicht beworben wurde.", system: "WordPress" },
      { title: "Text und Bild entstehen", text: "Die KI schreibt den Text und wählt das Bild. Daraus wird ein Pin in einer von sechs Gestaltungen.", system: "Claude" },
      { title: "Schlussredaktion", text: "Jede Zahl muss im Artikel stehen. Dann prüft ein zweiter KI-Durchgang den fertigen Pin.", system: "Regeln und Claude" },
      { title: "Pin geht online", text: "Erledigt ist er erst, wenn er auf Pinterest wirklich zu sehen ist.", system: "Pinterest" },
    ],
    day: {
      lane: "Pinterest",
      title: "Pinterest, pro Account",
      count: "12–18",
      unit: "Pins am Tag",
      month: "bis zu 540 im Monat",
      times: [7, 8.2, 9.2, 10.4, 11.5, 12.5, 13.7, 14.7, 15.9, 17, 18.1, 19.1, 20.3, 21.4, 22.5],
    },
  },
];

/**
 * Film mit Ton: quer für breite Bildschirme, hoch fürs Telefon. `poster` ist das Filmplakat im selben Format, `card` das Querplakat in klein für die
 * Karte am Telefon. `play` sagt in Prozent, wo der Abspielknopf auf dem Plakat sitzt; mit `stands` steht er mit der Unterkante auf diesem Punkt.
 * `script` ist der gesprochene Text.
 */
export type Explainer = {
  id: string;
  title: string;
  line: string;
  seconds: number;
  wide: { src: string; poster: string };
  tall: { src: string; poster: string };
  card: string;
  play: { x: number; y: number; stands?: boolean };
  script: readonly string[];
  note: string;
};
const FILM_PATH = V.replace(/studio$/, "filme");
const cuts = (file: string, art: string) => ({
  wide: { src: `${FILM_PATH}/${file}-quer.mp4`, poster: `/media/filme/${art}-quer.webp` },
  tall: { src: `${FILM_PATH}/${file}-hoch.mp4`, poster: `/media/filme/${art}-hoch.webp` },
  card: `/media/filme/${art}-karte.webp`,
});
// Beide Filme vom 01.01.2027: Raumszenen, Schrift, Musik und Geräusche selbst gebaut und auf den Takt geschnitten, Filmszenen aus unserem
// Creator Studio (MiniMax H3), Stimme aus ElevenLabs. „Ein Mensch“ zeigt echte Ansichten unserer Projekte, den Ablauf unseres Pinterest-Posters
// und Code dieser Website. Die Demo des PV Lead Systems ist nicht freigegeben und fehlt. „Über zehn“ bei Plattformen und Jahren nach Angabe
// von Markus Schulz (31.12.2026). „Keine Kamera“ erzählt nach seiner Vorgabe, wie dieser Film entstanden ist: Leila plant, Kyra übergibt, der
// KI-Agent produziert. Dafür lief die echte Oberfläche von Creator Studio mit den Szenen aus „Ein Mensch“ als Beispieldaten.
// Am Schluss blickt der Stier aus unserem Logo in die Kamera und schnaubt. Bei „Keine Kamera“ entpuppt sich davor die Mondlandung als Kulisse
// mit unserem Regiestuhl, die Fußnote im Film stellt sie richtig.
// Plakate: Motive aus Creator Studio (Grok Image 2.0), darin unser Original-Logo und die echte Ansicht des Editors. Der Mann ist erfunden.
export const FILMS = {
  ein: {
    id: "ein-mensch",
    title: "Ein Mensch",
    line: "Über zehn eigene Plattformen, ein Mensch mit Verantwortung und eine Armee von KI-Agenten. Und warum eine Website allein noch kein Geschäftsmodell ist.",
    seconds: 92,
    ...cuts("ein-mensch-stier", "plakat-ein-mensch"),
    play: { x: 43.4, y: 42 },
    script: [
      "Wir besitzen über zehn digitale Plattformen. Dahinter steht ein Mensch, der Verantwortung trägt. Und eine Armee spezialisierter KI-Agenten.",
      "Wir entwickeln Websites. Vergleichsportale. Affiliate-Magazine. Intelligente Anwendungen. Und automatisierte Geschäftsprozesse. Doch eine Website allein ist noch kein Geschäftsmodell. Entscheidend ist, was dahintersteckt.",
      "Seit über zehn Jahren entwickeln und begleiten wir digitale Projekte in den unterschiedlichsten Branchen. Und was wir für unsere Kunden entwickeln, nutzen wir auch selbst. Um Einnahmen zu erzielen. Um Prozesse zu automatisieren. Und um unabhängiger von manueller Arbeit zu werden.",
      "Künstliche Intelligenz macht unsere Entwicklung schneller. Das Ergebnis bestimmen Erfahrung, Strategie und menschliche Verantwortung. Wir nehmen nicht jedes Projekt an. Wir arbeiten mit Menschen, die bereit sind, in ihre Idee zu investieren. Und die langfristig etwas aufbauen wollen.",
      "Digital-Perfect. Wir verkaufen nicht einfach Websites. Wir entwickeln digitale Geschäftsmodelle. Und die Systeme dahinter.",
    ],
    note: "Die Ansichten unserer Projekte und der Code sind echt, Meldungen und die Seite „Deine Website“ sind Beispiele. Plakat, Filmszenen und Stimme sind mit KI erstellt.",
  },
  kamera: {
    id: "keine-kamera",
    title: "Keine Kamera",
    line: "So ist unser Werbefilm „Ein Mensch“ entstanden: Leila plant, Kyra übergibt, und der KI-Agent produziert in Creator Studio, unserer eigenen Software.",
    seconds: 92,
    ...cuts("keine-kamera-mond", "plakat-keine-kamera"),
    play: { x: 31.4, y: 39.2, stands: true },
    script: [
      "Diesen Film hat niemand gedreht. Keine Kamera. Kein Team. Kein Set. Am Anfang steht ein Mensch. Mit einer Idee.",
      "Leila macht daraus einen Plan. Kyra schickt ihn an den Agenten. Beide sind KI. Und der Agent? Legt los.",
      "Das ist Creator Studio. Unsere eigene Software. Figuren. Bilder. Videos. Stimmen. Alles an einem Ort. Ein Satz wird zum Bild. Das Bild wird zum Film. Und was nicht passt, fliegt raus.",
      "Dann kommt der Schnitt. Automatisch. Auf den Takt. Einmal quer. Einmal fürs Handy. Das letzte Wort hat ein Mensch.",
      "Und wer hat diesen Film hier gemacht? „Und … Schnitt!“ Eben. Creator Studio. Von Digital-Perfect. Wir bauen, was dahintersteckt.",
    ],
    note: "Der Ablauf ist nachgestellt und gekürzt. Die Oberfläche von Creator Studio ist echt, Leila und Kyra sind KI, ihre Gesichter erfunden. Plakat, Filmszenen und Stimme sind mit KI erstellt. Die Mondlandung war trotzdem echt.",
  },
} as const satisfies Record<string, Explainer>;

/**
 * Der KI-Leitstand. Abläufe, Zeiten und Grenzen stehen so in seinem Programm (nachgelesen am 31.12.2026): Prüfung alle fünf Minuten, Ausfall
 * erst nach der zweiten gescheiterten Prüfung, höchstens drei Anrufe je Anliegen und keiner in der Nacht, Tagesbericht ab 9 Uhr als Text
 * und Sprachnachricht, Rückruf auf „Ruf mich an“. Ausführen, ändern oder freigeben kann er nichts.
 */
export const WATCH: Automation = {
  key: "leitstand",
  tab: ["KI-Leitstand"],
  rhythm: "Rund um die Uhr",
  text: "Der KI-Leitstand prüft unsere Websites vollautomatisch. Fällt eine aus, ruft er Markus an und erzählt ihm, was los ist.",
  stations: ["Wache", "Gegenprobe", "Anruf", "Gespräch", "Entscheidung"],
  steps: [
    { title: "Alle fünf Minuten", text: "Er ruft unsere Websites auf und schaut, ob sie antworten.", system: "Eigener Server" },
    { title: "Lieber zweimal prüfen", text: "Erst wenn auch die zweite Prüfung scheitert, gilt die Seite als ausgefallen.", system: "Feste Regeln" },
    { title: "Das Telefon klingelt", text: "Der Server startet den Anruf, die KI spricht. Dafür muss niemand einen Knopf drücken.", system: "Telegram" },
    { title: "Reden statt lesen", text: "Er sagt, was los ist, und antwortet auf Rückfragen. Dafür liest er vorher unsere Projektberichte.", system: "KI-Stimme" },
    { title: "Markus entscheidet", text: "Der Leitstand ändert nichts und gibt nichts frei. Läuft die Seite wieder, meldet er sich.", system: "Mensch" },
  ],
  note: "Ablauf vereinfacht dargestellt. Das Gespräch ist ein Beispiel, den Projektnamen haben wir erfunden.",
};
export type ExampleCall = {
  /** Aufnahme des Gesprächs. Lädt erst, wenn jemand sie hören will. */
  sound: string;
  /** `ms` ist die Länge der Zeile. Zeilen des Leitstands sind gesprochen, `at` sagt je Wort, wann es in der Aufnahme beginnt. */
  lines: readonly { who: "Leitstand" | "Markus"; text: string; ms: number; at?: readonly number[] }[];
  /** Nachricht, die nach dem Gespräch kommt. */
  after: { time: string; text: string };
  facts: readonly { title: string; count: string; unit: string; more: string }[];
};
// Erfundenes Gespräch, wie der Leitstand es führen würde. Echte Projekte nennt es nicht (Vorgabe von Markus Schulz, 31.12.2026).
// Der Leitstand hat eine eigene KI-Stimme, eine andere als der Sprecher der Filme.
export const WATCH_CALL: ExampleCall = {
  sound: `${FILM_PATH}/beispielanruf-2027.mp3`,
  lines: [
    { who: "Leitstand", text: "Hallo, hier ist dein Leitstand. Passt es gerade kurz? Projekt Polarfuchs ist seit 14\u00a0Uhr\u00a032 nicht erreichbar. Fünf Minuten später habe ich noch mal nachgesehen, da war immer noch nichts. Alle anderen Seiten laufen.", ms: 12926, at: [63, 667, 818, 931, 1082, 2026, 2252, 2403, 2743, 3913, 4290, 4969, 5158, 5422, 6630, 6856, 7875, 8063, 8441, 8780, 8931, 9045, 9196, 9309, 10252, 10403, 10592, 10780, 10931, 11611, 11837, 12139, 12441] },
    { who: "Markus", text: "Weißt du schon, woran es liegt?", ms: 1900 },
    { who: "Leitstand", text: "Bestätigt ist noch nichts. Im Projektbericht steht aber, dass um zwei ein Update eingespielt wurde. Da würde ich zuerst nachsehen.", ms: 7172, at: [150, 678, 867, 1017, 1810, 1999, 2640, 2942, 3294, 3508, 3697, 4074, 4300, 4678, 5206, 5848, 5961, 6150, 6263, 6640] },
    { who: "Markus", text: "Gut, ich schau rein. Sonst noch was?", ms: 2000 },
    { who: "Leitstand", text: "Nein, das war alles. Ich prüfe weiter und schreibe dir, sobald Polarfuchs wieder da ist. Den Kaffee kannst du mitnehmen.", ms: 6389, at: [125, 653, 804, 1068, 1634, 1785, 2087, 2389, 2540, 2917, 3118, 3408, 3936, 4200, 4502, 5084, 5182, 5458, 5672, 5823] },
  ],
  after: { time: "14:58", text: "Wieder da: Polarfuchs ist erreichbar." },
  facts: [
    { title: "Prüfung", count: "5", unit: "Minuten Abstand", more: "Tag und Nacht" },
    { title: "Anruf", count: "3", unit: "Versuche", more: "nachts lässt er Markus schlafen" },
    { title: "Tagesbericht", count: "9", unit: "Uhr, jeden Tag", more: "zum Lesen und Anhören" },
    { title: "Rückruf", count: "1", unit: "Satz genügt", more: "„Ruf mich an“" },
  ],
};
export const AUTOMATIONS: readonly Automation[] = [...POSTERS, WATCH];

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
  /** Kamerafahrt durch das Projekt. Fehlt sie, bleibt die Ansicht stehen. */
  film?: readonly Take[];
  /** Farben aus der Ansicht, als „R, G, B“: Schein der Fläche und Licht auf dem Fenster. */
  glow: string;
  light: string;
  /** Nur bei öffentlichen Seiten. */
  href?: string;
  /** Steht anstelle des Verweises, solange die Seite noch nicht offen ist. */
  soon?: string;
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
    ...views("creator-studio-2026-12"),
    film: STUDIO_FILM,
    glow: "255, 107, 44",
    light: HERO_DOCK.light,
    href: "/creator-studio",
    problem: "KI-Figuren sehen von Bild zu Bild gern ein bisschen anders aus. Hier bleiben sie über feste Referenzbilder wiedererkennbar, und aus den Clips schneidet das Studio gleich das fertige Video.",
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
    ...views("rank-scout-2026-12"),
    film: [take("rank-scout", 4552, [0, 690, 1370, 2335, 3750])],
    glow: "46, 96, 255",
    light: "110, 160, 255",
    href: "https://rank-scout.com",
    problem: "Auch Verträge haben Nebenwirkungen. Bei RankScout liegt deshalb jedem Vergleich ein Beipackzettel bei: Er sagt, was fehlt und wer daran verdient.",
    built: ["Vergleichsseiten aus einer gemeinsamen Datenbank", "Sechs feste Fragen zu jedem Vertrag", "Verwaltung für Inhalte, Weiterleitungen und Anfragen", "Fertig ausgelieferte Seiten für Suchmaschinen"],
    share: "Konzept, Entwicklung und Betrieb. Die Rechner und Anfragen laufen über Partner.",
    tech: ["React", "TypeScript", "Supabase"],
    interest: "Plattform oder Portal",
  },
  {
    id: "tiertarif",
    name: "TierTarif",
    host: "tiertarif.com",
    kind: "Portal für Tierversicherungen",
    group: "own",
    ...views("tiertarif-2026-12"),
    film: [take("tiertarif", 5052, [0, 1004, 2563, 3164, 4250], [0, 68])],
    glow: "24, 128, 108",
    light: "255, 214, 170",
    href: "https://tiertarif.com",
    problem: "Was eine Tierversicherung wirklich zahlt, steht im Kleingedruckten. TierTarif rechnet an Beispielen vor, was am Halter hängen bleibt.",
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
    ...views("pudel-schulz-2026-12"),
    film: [take("pudel-schulz", 3232, [0, 772, 1586, 2430], [0, 69])],
    glow: "206, 142, 38",
    light: "255, 214, 150",
    href: "https://pudelschulz.de",
    problem: "Wer einen Hund hat, hat ständig Fragen, zur Gesundheit, zum Futter, zur Erziehung. Das Magazin sammelt die Antworten und sortiert sie nach Themen.",
    built: ["Magazin für alle Rassen", "Suche über alle Beiträge", "Rechner für den Alltag mit Hund"],
    share: "Konzept, Aufbau, Inhalte und Betrieb",
    tech: ["WordPress"],
    interest: "Webdesign oder Webentwicklung",
  },
  {
    id: "media-bro",
    name: "Media-Bro",
    host: "media-bro.de",
    kind: "Magazin für KI und digitale Praxis",
    group: "own",
    ...views("media-bro-2026-12"),
    film: [take("media-bro", 2412, [0, 564, 1610], [0, 82])],
    glow: "128, 178, 32",
    light: "206, 240, 120",
    href: "https://media-bro.de",
    problem: "KI-Werkzeuge ändern sich gefühlt jede Woche. Das Magazin erklärt sie mit Quellen und schreibt dazu, wann zuletzt geprüft wurde.",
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
    ...views("pv-system-2026-12"),
    film: [take("pv-rechner", 1456, [0, 655], [0, 64]), take("pv-foerderung", 1252, [0, 450], [0, 64])],
    glow: "30, 160, 88",
    light: "255, 200, 120",
    problem: "Wer eine Photovoltaikanlage plant, will zuerst eine Hausnummer. Die Rechner liefern sie sofort und schicken die Eckdaten gleich mit der Anfrage mit.",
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
    ...views("sternencode-2026-12"),
    film: [take("sternencode", 3028, [0, 799, 1690, 2226], [0, 65])],
    glow: "124, 84, 232",
    light: "214, 170, 255",
    href: "https://sternencode.de",
    problem: "Jeder Report entsteht für eine Person neu. Bestellen, bezahlen, PDF im Postfach: Der ganze Weg läuft automatisch.",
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
    // Ohne Fahrt, solange der Shop zu ist.
    ...views("mm-pool"),
    glow: "18, 134, 186",
    light: "170, 226, 255",
    // Ohne Verweis: Der Shop zeigt seit Ende Dezember 2026 nur „Wir eröffnen in Kürze“ und ein Passwortfeld (gesehen am 31.12.2026). Ist er
    // offen, kommt href: "https://mmpool.at" zurück und `soon` fällt weg.
    soon: "Eröffnet in Kürze",
    problem: "Ein großes Sortiment, und trotzdem soll man schnell das Richtige finden. Dafür haben wir Gestaltung, Menü und Kategorien aufgeräumt.",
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
    ...views("seedsnmore-2026-12"),
    film: [take("seedsnmore", 1492, [0, 690])],
    glow: "178, 146, 60",
    light: "255, 226, 160",
    href: "https://seedsnmore.at",
    problem: "Neue Produkte von Hand anlegen dauert. Unser Importwerkzeug bereitet sie vor, online gehen sie erst nach der Freigabe.",
    built: ["Import über die Schnittstelle des Shops", "Testlauf mit einem Produkt vor dem vollen Import", "Preisabgleich und Protokoll"],
    share: "Gestaltung des Shops und Entwicklung des Importwerkzeugs",
    tech: ["WooCommerce", "REST-API", "Node.js"],
    interest: "Onlineshop (Shopify, E-Commerce)",
  },
  {
    id: "kraftstamm",
    name: "Kraftstamm",
    host: "kraftstamm.at",
    kind: "Onlineshop, Österreich",
    group: "client",
    // Ohne Fahrt: Der Shop steht hinter einer Altersabfrage, die Ansicht zeigt einen unserer Bausteine.
    ...views("kraftstamm"),
    glow: "34, 140, 84",
    light: "190, 240, 200",
    href: "https://kraftstamm.at",
    problem: "Käufer suchen nach Sorte und Größe. Unsere eigenen Bausteine im Shop bringen sie mit ein paar Klicks zum passenden Artikel.",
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
  ...shots("creator-studio-schnitt-2026-12"),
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
 * Seiten und wo eine Anwendung läuft. `links` nennt die verbundenen Bausteine, `text` erklärt sie.
 */
export type SystemNode = { id: string; name: string; line: string; text: string; links: readonly string[] };
export const HEAD_NODE: SystemNode = {
  id: "digital-perfect",
  name: "Digital-Perfect",
  line: "Markus Schulz entwickelt, prüft und gibt frei",
  text: "Hier läuft alles zusammen: Konzept, Entwicklung, Prüfung und Betrieb. Jedes Projekt hängt hier dran, und jede Änderung geht über Markus.",
  links: PROJECTS.map((project) => project.id),
};
const PROJECT_NOTES: Record<string, Omit<SystemNode, "id" | "name">> = {
  "creator-studio": { line: "Software für KI-Content", text: "Unser Hauptprojekt, es hängt direkt an Digital-Perfect. Die Filme und Figuren auf dieser Website sind darin entstanden. Es läuft auf unserem eigenen Server, mit eigener Datenbank.", links: ["digital-perfect", "agenten", "server", "daten"] },
  "rank-scout": { line: "Vergleichs\u00adportal", text: "Läuft als eigene Anwendung auf unserem Server, mit eigener Datenbank und eigener Verwaltung.", links: ["digital-perfect", "server", "daten"] },
  tiertarif: { line: "Tier\u00adversicherungen", text: "Läuft als eigene Anwendung auf unserem Server. Pudel Schulz verlinkt die passenden Vergleiche hierher.", links: ["digital-perfect", "pudel-schulz", "server", "daten"] },
  "pudel-schulz": { line: "Hunde\u00admagazin", text: "Das Magazin läuft auf WordPress.com. Wo es passt, verlinkt es die Vergleiche auf TierTarif.", links: ["digital-perfect", "tiertarif", "wordpress"] },
  "media-bro": { line: "KI-Magazin", text: "Läuft mit eigenem Theme und eigenem Plugin auf unserem Server. Neue Fassungen kommen über Git dorthin.", links: ["digital-perfect", "server"] },
  "pv-lead-system": { line: "Photovoltaik\u00adrechner", text: "Rechner, Anfragen und Verwaltung für Photovoltaik, alles in einem eigenen System.", links: ["digital-perfect"] },
  sternencode: { line: "Horoskope als PDF", text: "Bestellung, Bezahlung und Versand der Reports laufen automatisch, als eigene Anwendung auf unserem Server.", links: ["digital-perfect", "server"] },
  "mm-pools": { line: "Poolshop", text: "Der Shop läuft auf Shopify und eröffnet in Kürze. Von uns kommen Gestaltung, Struktur und Suchmaschinen\u00adoptimierung.", links: ["digital-perfect", "shops"] },
  seedsnmore: { line: "Pflanzen\u00adbedarf", text: "Unser Importwerkzeug legt neue Produkte im WooCommerce-Shop als Entwurf an. Online gehen sie erst nach der Freigabe.", links: ["digital-perfect", "import", "shops"] },
  kraftstamm: { line: "Onlineshop", text: "Der Shop läuft auf Shopify. Von uns kommen eigene Bausteine und Suchmaschinen\u00adoptimierung.", links: ["digital-perfect", "shops"] },
};
export const PROJECT_NODES: readonly SystemNode[] = PROJECTS.map((project) => ({ id: project.id, name: project.name, ...PROJECT_NOTES[project.id] }));
// Bei den Postern steht nicht, woher ihre Artikel kommen und auf welchen Seiten sie posten (Vorgabe von Markus Schulz, 31.12.2026).
export const AGENT_NODES: readonly SystemNode[] = [
  { id: "facebook", name: "Facebook-Poster", line: "Drei Beiträge am Tag", text: "Holt sich einen Artikel, lässt die KI daraus einen Beitrag schreiben, prüft ihn und postet ihn. Jeden Tag um 11, 17 und 20 Uhr.", links: ["digital-perfect"] },
  { id: "pinterest", name: "Pinterest-Poster", line: "12 bis 18 Pins am Tag, pro Account", text: "Versorgt mehrere Accounts. Ein KI-Durchgang schreibt den Text und wählt das Bild, ein zweiter prüft den fertigen Pin, bevor er online geht.", links: ["digital-perfect", "server"] },
  { id: "leitstand", name: "KI-Leitstand", line: "Passt auf und ruft an", text: "Sieht alle fünf Minuten nach, ob unsere Websites laufen. Fällt eine aus, ruft er Markus an, sagt, was los ist, und antwortet auf Rückfragen.", links: ["digital-perfect", "rank-scout", "tiertarif", "pudel-schulz", "media-bro", "server"] },
  { id: "agenten", name: "Entwickler-Agenten", line: "Code, Tests und Prüfungen", text: "KI-Agenten schreiben Code und Tests für unsere Systeme. Markus prüft jede Änderung und gibt sie von Hand frei.", links: ["digital-perfect", "creator-studio"] },
  { id: "import", name: "Produktimport", line: "Neue Artikel als Entwurf", text: "Bereitet neue Produkte für SeedsnMore vor. Online gehen sie erst nach der Freigabe.", links: ["seedsnmore"] },
];
export const SERVER_NODES: readonly SystemNode[] = [
  { id: "server", name: "Eigener Server", line: "Jede Anwendung für sich", text: "Hier laufen diese Website, Creator Studio, RankScout, TierTarif, Media-Bro, Sternencode, der Pinterest-Poster und der KI-Leitstand, jede Anwendung getrennt von den anderen.", links: ["digital-perfect", "creator-studio", "rank-scout", "tiertarif", "media-bro", "sternencode", "pinterest", "leitstand"] },
  { id: "daten", name: "Eigene Datenbanken", line: "Je Projekt eine eigene", text: "Diese Website, Creator Studio, RankScout und TierTarif haben je eine eigene Datenbank. Die Daten bleiben getrennt.", links: ["digital-perfect", "creator-studio", "rank-scout", "tiertarif"] },
  { id: "wordpress", name: "WordPress.com", line: "Heimat von Pudel Schulz", text: "Hier liegt das Hundemagazin Pudel Schulz.", links: ["pudel-schulz"] },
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

// Wortlaut nach den Vorgaben von Markus Schulz vom 26. und 31.12.2026.
export const FOUNDER = {
  name: "Markus Schulz",
  role: "Gründer, Digital-Perfect",
  // Eine Aufnahme in drei Zuschnitten: ganz für breite Fenster, bis zur Hüfte für Telefon und Kontaktkarte, nur der Kopf für kleine Flächen.
  image: "/media/gruender/markus-schulz-digital-perfect.webp",
  portrait: "/media/gruender/markus-schulz-digital-perfect-portrait.webp",
  avatar: "/media/gruender/markus-schulz-digital-perfect-kopf.webp",
  // Der Hinweis gehört überall dazu, wo das Bild groß zu sehen ist.
  note: "Porträt mit KI erstellt",
  text: "Markus Schulz ist Entwickler, SEO-Spezialist und Gründer von Digital-Perfect und vielen weiteren Projekten. Seit über zehn Jahren entwickelt und betreut er digitale Projekte, eigene und die von Kunden.",
  quote: [
    "Für ein paar kleine Funktionen habe ich früher Wochen gebraucht, alles von Hand. Heute bin ich eine Ein-Mann-Armee mit zwei Händen voll guter KI-Agenten, und dasselbe geht wesentlich schneller.",
    "Dass der Großteil mit KI entsteht, streite ich gar nicht ab. Sie ist bei mir aber Werkzeug und nicht Entscheider: Jede Änderung prüfe ich selbst und gebe sie von Hand frei.",
    "Hier stehen vor allem unsere eigenen Projekte und ein paar engere Kunden. Die meisten arbeiten mit uns im Hintergrund, darunter richtig große Player mit Riesenprojekten. Die haben es nicht nötig, auf unserer Website zu stehen. Sie arbeiten mit uns, weil wir uns auskennen und Systeme mit Wirkung bauen. Dir zeige ich deshalb unsere eigenen: Daran siehst du, wie ich und meine Agenten arbeiten.",
    "Ich nehme nicht jedes Projekt an. Am liebsten arbeite ich mit Menschen, die in ihre Idee investieren und langfristig etwas aufbauen wollen.",
  ],
  points: ["10+ eigene Plattformen im laufenden Live-Betrieb", "Konzept, Entwicklung und SEO aus einer Hand", "Direkter Draht zu Markus, vom ersten Gespräch bis zum Betrieb", "Sitz in Linz, tätig für Unternehmen in ganz Österreich"],
};

// So läuft ein Projekt ab. Beschreibung der Arbeitsweise, keine Zusage zu Fristen, Preisen oder Umfang.
export const WAYS = [
  { title: "Gespräch", text: "Du erzählst, was du vorhast und was es dir bringen soll. Das Erstgespräch ist kostenlos, und wir sagen offen, ob wir die Richtigen dafür sind." },
  { title: "Konzept", text: "Wir schreiben auf, was gebaut wird, womit und in welcher Reihenfolge. Erst danach geht es los." },
  { title: "Umsetzung", text: "Wir bauen in überschaubaren Schritten und zeigen dir Zwischenstände, bevor etwas online geht." },
  { title: "Betrieb", text: "Wenn du willst, bleiben wir dran: Wartung, Erweiterungen und Sichtbarkeit." },
] as const;

/**
 * Kundenstimmen im Wortlaut der Bewertungen im Google-Unternehmensprofil (abgelesen am 31.12.2026, Kürzungen mit „…“). Die Einträge kommen
 * aus der Einstellung home_testimonials und werden am Anfang ihres Textes erkannt: Hier stehen Name, Rolle und Wortlaut dazu. Namen nach
 * Vorgabe von Markus Schulz. Führt die Einstellung dieselben Angaben, kann die Liste entfallen.
 */
export type Voice = { name: string; role: string; text: string };
const VOICE_LABELS: readonly (Omit<Voice, "text"> & { starts: string; text?: string })[] = [
  {
    starts: "Ich bin äußerst zufrieden mit der Zusammenarbeit mit Digital-Perfect",
    name: "Marcel M.",
    role: "Event-Manifest",
    text: "Ich bin äußerst zufrieden mit der Zusammenarbeit mit Digital-Perfect. Markus hat meine Seite Event-Manifest komplett von Grund auf aufgebaut – inklusive Logo, SEO-Optimierung und vielen weiteren Details, an die ich selbst nie gedacht hätte. …",
  },
  { starts: "Digital-Perfect betreut uns seit mehreren Monaten", name: "Kunde aus der Unternehmensberatung", role: "Webdesign & SEO" },
  // Die Stimme von Kraftstamm ist auf Wunsch von Markus Schulz (31.12.2026) durch eine andere Bewertung ersetzt.
  {
    starts: "Wir werden seit über 1,5 Jahren von Markus betreut",
    name: "Gregor",
    role: "SEO",
    text: "Ich bin absolut begeistert von der Zusammenarbeit mit digital-perfect.com! Die SEO-Optimierung wurde auf höchstem Niveau umgesetzt und hat meine Erwartungen sogar übertroffen. Schon nach kurzer Zeit waren deutliche Verbesserungen sichtbar – sowohl bei der Sichtbarkeit als auch bei der Performance meiner Website. …",
  },
  {
    starts: "Die Zusammenarbeit für unser neues Logo",
    name: "Firmenkunde",
    role: "Logo & Website",
    text: "Die Zusammenarbeit mit Digital-Perfect für unser neues Logo und unsere neue Website war von Anfang bis Ende top. Man merkt sofort, dass hier viel Gefühl für Design, Farben und Markenwirkung vorhanden ist. Wir wurden in jeden wichtigen Schritt eingebunden und fühlen uns im Endergebnis zu 100 % wiedererkannt. …",
  },
  {
    starts: "Habe eine SEO",
    name: "Renate G.",
    role: "SEO und Shopify-Shop",
    text: "Habe eine SEO Optimierung, sowie Shopify-Shop Erstellung gekauft. Die Ergebnisse waren sofort zu sehen, Wahnsinn bin sehr zufrieden :) hier ist ein Profi am Werk. Markus, der Inhaber, hat mir ein ganzes Konzept erstellt und umgesetzt. Hier wird noch mit Leidenschaft gearbeitet!",
  },
];
/** Einträge aus der Verwaltung als Kundenstimmen, unvollständige fallen weg. */
export const voicesOf = (entries: unknown): Voice[] =>
  (Array.isArray(entries) ? entries : []).flatMap((entry) => {
    const item = (entry ?? {}) as Record<string, unknown>;
    const pick = (key: string) => (typeof item[key] === "string" ? (item[key] as string).trim() : "");
    const name = pick("name");
    const text = pick("quote") || pick("text") || pick("content");
    const role = [pick("role"), pick("company")].filter(Boolean).join(", ");
    const label = VOICE_LABELS.find((known) => text.startsWith(known.starts));
    return name && text ? [{ name: label?.name ?? name, role: label?.role ?? role, text: label?.text ?? text }] : [];
  });

// Direkter Weg neben dem Formular. Angaben von Markus Schulz (31.12.2026); die E-Mail-Adresse aus den Einstellungen der Website geht vor.
export const DIRECT_CONTACT = { phone: "+43 676 6668275", mail: "hello@digital-perfect.com" } as const;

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
