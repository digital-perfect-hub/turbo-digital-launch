// Inhalte der Premium-Seiten. Nur belegte Aussagen: Funktionsumfang und Modelle stammen aus der
// Creator-Studio-Dokumentation (README, PROJEKTSTATUS), die Leistungen aus der Strategie von Digital-Perfect.
// Nicht behauptet werden: Kundenzahlen, Lip-Sync, automatisches Veröffentlichen, Ranking- oder Rechtsgarantien.

export const STUDIO_URL = "https://studio.digital-perfect.com";

// hint: die Zeile unter dem Eintrag im mobilen Menü.
export const NAV_LINKS = [
  { label: "Creator Studio", href: "/creator-studio", hint: "Dein eigener KI-Creator: Bilder, Videos, Posts" },
  { label: "Leistungen", href: "/leistungen", hint: "Webdesign, SEO und KI-Sichtbarkeit" },
  { label: "Projekte", href: "/projekte", hint: "Portale, ein Magazin, ein SEO-Projekt" },
  { label: "Kontakt", href: "/kontakt", hint: "Du sprichst direkt mit Markus" },
] as const;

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

export type Film = {
  id: string;
  /** „Creator“ oder „Freies Video“ */
  tag: string;
  /** Name der Figur oder „Ohne Creator“ */
  who: string;
  title: string;
  /** Ab dieser Sekunde des durchgehenden Films gehört die Anzeige diesem Film (Mitte der Überblendung). */
  cue: number;
  /** Sprungziel bei der Auswahl: erste Sekunde, in der nur noch dieser Film zu sehen ist (dort liegt ein Schlüsselbild). */
  start: number;
};

/**
 * Die Hero-Filme liegen je Format als EIN durchgehender Film vor, die Überblendungen sind eingerechnet. Ein Video-Element,
 * ein Abruf, kein Wechsel zwischen Dateien: Telefone laden ein Video erst, wenn es läuft, ein zweiter Film ließ sich dort
 * nicht verlässlich vorbereiten. Der Film endet mit der Überblendung zurück auf seinen Anfang, die Schleife hat keinen Sprung.
 * Erzeugt mit dem Skript reel.sh (ffmpeg, xfade); die Zeiten unten folgen aus den Bildzahlen dort.
 */
export type Reel = {
  src: string;
  /** Erstes Bild des Films, deckungsgleich mit dem Start. */
  poster: string;
  duration: number;
  /** Ab hier blendet der Film auf den Anfang zurück: Die Anzeige springt auf den ersten Film. */
  wrap: number;
  films: Film[];
};

// Hero am Rechner: fünf Filme im Querformat (1600 × 900, zusammen 34,6 s).
export const HERO_WIDE: Reel = {
  src: `${V}/hero-reel-wide.mp4`,
  poster: `${M}/hero-reel-wide.webp`,
  duration: 34.583,
  wrap: 34.208,
  films: [
    { id: "hero-maria-see", tag: "Creator", who: "Maria Noelle", title: "Abend am Bergsee", cue: 0, start: 0 },
    { id: "world-vulkan", tag: "Freies Video", who: "Ohne Creator", title: "Vulkan in der Dämmerung", cue: 6.542, start: 6.959 },
    { id: "hero-laura-neon", tag: "Creator", who: "Laura Bellame", title: "Neonnacht in der Stadt", cue: 13.458, start: 13.834 },
    { id: "world-alpen", tag: "Freies Video", who: "Ohne Creator", title: "Alpen im Morgenlicht", cue: 20.375, start: 20.75 },
    { id: "hero-maria-loft", tag: "Creator", who: "Maria Noelle", title: "Nacht im Loft", cue: 27.292, start: 27.709 },
  ],
};

// Hero am Telefon: dieselbe Idee im Hochformat (720 × 1280, zusammen 30,3 s).
export const HERO_TALL: Reel = {
  src: `${V}/hero-reel-tall.mp4`,
  poster: `${M}/hero-reel-tall.webp`,
  duration: 30.333,
  wrap: 29.958,
  films: [
    { id: "maria-cafe", tag: "Creator", who: "Maria Noelle", title: "Cappuccino am Fenster", cue: 0, start: 0 },
    { id: "world-vulkan-tall", tag: "Freies Video", who: "Ohne Creator", title: "Vulkan in der Dämmerung", cue: 5.125, start: 5.5 },
    { id: "laura-strand", tag: "Creator", who: "Laura Bellame", title: "Abend am Strand", cue: 12.042, start: 12.459 },
    { id: "world-alpen-tall", tag: "Freies Video", who: "Ohne Creator", title: "Alpen im Morgenlicht", cue: 17.542, start: 17.959 },
    { id: "maria-gipfel", tag: "Creator", who: "Maria Noelle", title: "Morgen über den Wolken", cue: 24.458, start: 24.834 },
  ],
};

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
    about: "Maria ist unsere erste Figur. Braune Wellen, blaue Augen, Sommersprossen. In jeder Szene wiederzuerkennen, egal ob Café, Berggipfel oder Fotostudio.",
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
    about: "Laura hat langes schwarzes Haar und helle blaue Augen. Sie zeigt, wie dieselbe Figur vom Fitnessstudio ins Büro und an den Strand wechselt.",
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
    about: "Maya ist älter als Maria und Laura und steht für ruhigere Themen: Küche, Garten, ein gutes Buch. Auch das geht mit einem Creator.",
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
    about: "Leon ist unser jüngster Creator: kurzes dunkles Haar, graugrüne Augen, Dreitagebart. Angelegt, Referenzbilder erzeugt und noch am selben Abend in drei Szenen fotografiert.",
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

// So arbeitest du im Studio: sieben Schritte, so wie die App sie wirklich anbietet (Stand November 2026).
// Planung für Instagram, TikTok, X und Reddit; direktes Veröffentlichen gibt es nur für Instagram und ist in Erprobung.
export const STEPS = [
  {
    key: "creator",
    tab: "Creator",
    title: "Creator erstellen",
    text: "Du beschreibst deine Figur mit eigenen Worten: Alter, Haare, Augen, Stil. Das Studio macht daraus ein Hauptbild und vier weitere Ansichten. Daran orientiert sich später jedes neue Bild.",
  },
  {
    key: "bilder",
    tab: "Bilder",
    title: "Neue Bilder derselben Person",
    text: "Schreib, was du sehen willst, zum Beispiel „im Café, beiger Mantel“. Heraus kommt ein neues Bild von genau deiner Figur. So oft du willst.",
  },
  {
    key: "szenen",
    tab: "Szenen",
    title: "Szenen gestalten",
    text: "Für ein längeres Video legst du Szenen an: was passiert, was deine Figur trägt, wie sie sich bewegt. Auf Wunsch mit Sprecherstimme und Musik.",
  },
  {
    key: "videos",
    tab: "Videos",
    title: "Videos aus Bildern und Szenen",
    text: "Ein Klick macht aus einem Bild ein Video. Du wählst Länge und Format und siehst vorher, was es kostet.",
  },
  {
    key: "frei",
    tab: "Frei",
    title: "Freie Videos ohne Creator",
    text: "Nicht jedes Video braucht eine Person. Beschreib eine Landschaft oder eine Filmszene in einem Satz, oder starte mit einem eigenen Bild.",
  },
  {
    key: "schnitt",
    tab: "Schnitt",
    title: "Clips zusammenschneiden",
    text: "Im eingebauten Editor kürzt du Clips, bringst sie in Reihenfolge, legst Musik darunter und exportierst ein fertiges Video.",
  },
  {
    key: "posten",
    tab: "Posten",
    title: "Planen, posten oder herunterladen",
    text: "Fertige Inhalte planst du im Kalender für Instagram, TikTok, X und Reddit ein oder lädst sie herunter. Direktes Posten auf Instagram testen wir gerade.",
  },
] as const;

// Voreinstellungen aus der Kostenkontrolle von Creator Studio, einstellbar je Workspace.
export const COST_BAND = [
  { value: "0,10 $", label: "Limit pro Bild", note: "Voreinstellung, einstellbar" },
  { value: "2,00 $", label: "Limit pro Video", note: "Voreinstellung, einstellbar" },
  { value: "10 $", label: "Tagesbudget", note: "Voreinstellung, mit Protokoll" },
] as const;

export const COST_POINTS = [
  { title: "Preis vor dem Start", text: "Bevor ein Bild oder Video erzeugt wird, siehst du, was es kostet. Erst dein Klick startet den Auftrag." },
  { title: "Grenzen, die du setzt", text: "Ein Limit pro Bild, pro Video und pro Tag. Wird es erreicht, stoppt das Studio, statt weiter Geld auszugeben." },
  { title: "Jede Ausgabe im Blick", text: "Was ein Auftrag gekostet hat, steht im Verlauf und im Protokoll. Tarife und Preise bekommst du mit deiner Anfrage." },
  { title: "Für Teams gemacht", text: "Workspaces, Rollen und Einladungen, wenn mehrere Personen an denselben Creatorn arbeiten." },
] as const;

// Die drei Service-Säulen, je mit eigener Unterseite.
export const PILLARS = [
  { code: "WEB", title: "Webdesign & Entwicklung", text: "Eigenständige Websites, Shops und Plattformen. Individuell gestaltet, sauber gebaut, leicht zu pflegen.", href: "/webdesign", cta: "Webdesign ansehen" },
  { code: "SEO", title: "Technische SEO", text: "Crawling, Indexierung, Ladezeit und Struktur. Die Grundlage, damit Google deine Inhalte überhaupt findet.", href: "/technische-seo", cta: "Technische SEO ansehen" },
  { code: "GEO", title: "KI-Sichtbarkeit", text: "Damit ChatGPT, Perplexity und Googles KI-Antworten dein Unternehmen kennen, verstehen und nennen.", href: "/ki-sichtbarkeit", cta: "KI-Sichtbarkeit ansehen" },
] as const;

// Weitere Leistungen, die es ohne eigene Unterseite gibt.
export const MORE_SERVICES = ["SEO & lokale Sichtbarkeit", "Technische Betreuung & Monitoring", "Automatisierung von Abläufen"] as const;

export const SERVICE_LIST = [
  { title: "Premium-Webdesign", text: "Ein Auftritt, der nach dir aussieht und nicht nach Baukasten. Gestaltet für das Handy zuerst." },
  { title: "Webentwicklung", text: "Websites, Shops und Plattformen mit eigener Logik, Kundenkonten und Verwaltungsbereich." },
  { title: "Technische SEO", text: "Wir räumen auf, was Suchmaschinen bremst: Ladezeit, Struktur, Indexierung, strukturierte Daten." },
  { title: "SEO & lokale Sichtbarkeit", text: "Inhalte, interne Verlinkung und saubere Unternehmensangaben, damit dich Menschen in deiner Region finden." },
  { title: "KI-Sichtbarkeit (GEO)", text: "Wir sorgen dafür, dass KI-Assistenten deine Inhalte lesen können und dein Unternehmen richtig einordnen." },
  { title: "Technik & Automatisierung", text: "Formulare, Benachrichtigungen und Datenflüsse zwischen deinen Systemen. Dazu Betreuung und Monitoring." },
] as const;

export const DISCREET_NOTE = "Wir betreuen auch anspruchsvolle Projekte und Branchen, in denen Werberichtlinien und Anbieterwahl besondere Sorgfalt verlangen. Diskret und auf Anfrage.";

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

export const PROJECTS = [
  {
    name: "Tiertarif",
    host: "tiertarif.com",
    kind: "Vergleichsportal Tierversicherung",
    image: "/references/digital-perfect-referenz-tierversicherungs-vergleich-tiertarif-com.webp",
    href: "https://tiertarif.com",
    text: "Ein Vergleichsportal mit eigenem Rechner, redaktionellen Inhalten und sauberer Technik für Suchmaschinen.",
  },
  {
    name: "RankScout",
    host: "rank-scout.com",
    kind: "Vergleichsportal Versicherungen",
    image: "/references/digital-perfect-referenz-rank-scout-vergleichsportal-fuer-versicherungen.webp",
    href: "https://rank-scout.com",
    text: "Plattform mit vielen Vergleichsseiten, die aus einer gemeinsamen Datenbasis entstehen und sich zentral pflegen lassen.",
  },
  {
    name: "Pudel Schulz",
    host: "pudelschulz.de",
    kind: "Hundemagazin",
    image: "/references/digital-perfect-referenz-pudelschulz-de-hundemagazin.webp",
    href: "https://pudelschulz.de",
    text: "Ein Magazin rund um den Pudel: schnelle Seiten, klare Struktur, Inhalte im Mittelpunkt.",
  },
  {
    name: "Kraftstamm",
    host: "kraftstamm.at",
    kind: "SEO-Projekt, Österreich",
    image: "/references/digital-perfect-seo-referenz-kraftstamm-oesterreich.webp",
    href: "https://kraftstamm.at",
    text: "Technische und inhaltliche Suchmaschinenoptimierung für einen österreichischen Anbieter.",
  },
] as const;

export const FOUNDER = {
  name: "Markus Schulz",
  role: "Gründer, Digital-Perfect",
  image: "/markus-schulz-gruender-ceo-digital-perfect.webp",
  text: "Markus Schulz baut Creator Studio und betreut die Technik dahinter selbst, von der Datenbank bis zur Suchmaschine. Wer anfragt, spricht mit ihm und nicht mit einem Vertriebsteam.",
};

export const INTEREST_OPTIONS = [
  "Creator Studio: Pilotzugang",
  "Webdesign oder Webentwicklung",
  "Technische SEO",
  "SEO & lokale Sichtbarkeit",
  "KI-Sichtbarkeit (GEO)",
  "Technik & Automatisierung",
  "Etwas anderes",
] as const;

// Vorschaubild, wenn eine der Premium-Seiten geteilt wird (1200 × 630, aus dem Standbild des ersten Hero-Films).
export const SHARE_IMAGE = "/media/studio/share-creator-studio.jpg";
