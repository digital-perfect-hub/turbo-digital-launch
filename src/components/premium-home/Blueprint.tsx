import { useLayoutEffect, useMemo, useRef, useState, type ElementType } from "react";
import { Bot, Database, FileText, PackagePlus, PhoneCall, Pin, Server, Share2, ShoppingBag } from "lucide-react";
import { useMinWidth } from "./media";
import { Reveal } from "./motion";
import { AGENT_NODES, FOUNDER, GROUPS, HEAD_NODE, PROJECTS, PROJECT_NODES, SERVER_NODES, SYSTEM_NODES, projectOf, type SystemNode } from "./content";

/**
 * So hängt alles zusammen: oben Digital-Perfect, direkt darunter Creator Studio, dann die eigenen Plattformen und die Kundenprojekte,
 * die Agenten und zuletzt die Server. Ein Klick auf einen Baustein zeigt seine Verbindungen und erklärt sie.
 *
 * Am Rechner zeichnet ein SVG die Leitungen zwischen den gemessenen Kästen. Sie laufen über den Zeilen waagrecht und zwischen den Kästen
 * senkrecht, nie hinter einem Kasten hindurch. Auf schmalen Bildschirmen stehen die Zeilen an einem senkrechten Strang.
 */
const ICONS: Record<string, ElementType> = { facebook: Share2, pinterest: Pin, leitstand: PhoneCall, agenten: Bot, import: PackagePlus, server: Server, daten: Database, wordpress: FileText, shops: ShoppingBag };
const nodeOf = (id: string) => SYSTEM_NODES.find((node) => node.id === id) ?? HEAD_NODE;
const MAIN = "creator-studio";
const isOwn = (id: string) => PROJECTS.some((project) => project.id === id && project.group === "own");
const ROWS = [
  { key: "own", title: GROUPS[0].title, nodes: PROJECT_NODES.filter((node) => isOwn(node.id) && node.id !== MAIN) },
  { key: "client", title: GROUPS[1].title, nodes: PROJECT_NODES.filter((node) => !isOwn(node.id)) },
  { key: "agents", title: "Agenten und Automatisierungen", nodes: AGENT_NODES },
  { key: "server", title: "Server und Systeme", nodes: SERVER_NODES },
] as const;
const LEVEL: Record<string, number> = Object.fromEntries([
  [HEAD_NODE.id, 0],
  [MAIN, 1],
  ...ROWS.flatMap((row, index) => row.nodes.map((node) => [node.id, Math.max(2, index + 1)])),
]);

type Box = { left: number; right: number; top: number; bottom: number; mid: number };
type Boxes = Record<string, Box>;
type Point = readonly [number, number];

const LANE = 16;
// Abstand der waagrechten Stücke über einer Zeile: unten, was dort ankommt, darüber, was nur durch die Zeile hindurchgeht.
const ARRIVE = 16;
const PASS = 28;

/** Eckpunkte zu einem Pfad mit gerundeten Ecken. */
const trace = (points: readonly Point[]) => {
  const way = points.filter((point, index) => index === 0 || point[0] !== points[index - 1][0] || point[1] !== points[index - 1][1]);
  return way.map(([x, y], index) => {
    if (index === 0) return `M${x} ${y}`;
    const next = way[index + 1];
    if (!next) return `L${x} ${y}`;
    const [px, py] = way[index - 1];
    const bend = Math.min(10, (Math.abs(x - px) + Math.abs(y - py)) / 2, (Math.abs(next[0] - x) + Math.abs(next[1] - y)) / 2);
    const from = [x - Math.sign(x - px) * bend, y - Math.sign(y - py) * bend];
    const to = [x + Math.sign(next[0] - x) * bend, y + Math.sign(next[1] - y) * bend];
    return `L${from[0]} ${from[1]}Q${x} ${y} ${to[0]} ${to[1]}`;
  }).join("");
};
/** Eine Zeile von Kästen: ihre Oberkante und die Lücken, durch die eine Leitung nach unten darf. */
const rowOf = (boxes: Boxes, level: number) => {
  const row = Object.entries(boxes).filter(([id]) => LEVEL[id] === level).map(([, box]) => box).sort((a, b) => a.left - b.left);
  if (row.length === 0) return null;
  const gaps = row.slice(1).map((box, index) => Math.round((row[index].right + box.left) / 2));
  return { top: Math.min(...row.map((box) => box.top)), lanes: [row[0].left - LANE, ...gaps, row[row.length - 1].right + LANE] };
};
const wire = (boxes: Boxes, one: string, two: string) => {
  const [upper, lower] = LEVEL[one] <= LEVEL[two] ? [one, two] : [two, one];
  const [a, b] = [boxes[upper], boxes[lower]];
  if (!a || !b) return "";
  if (LEVEL[upper] === LEVEL[lower]) return trace([[a.mid, a.bottom], [a.mid, a.bottom + 14], [b.mid, a.bottom + 14], [b.mid, b.bottom]]);
  // Creator Studio hängt direkt an Digital-Perfect. Links daran vorbei geht es zu den eigenen Plattformen, rechts zu den Kundenprojekten.
  let x = upper !== HEAD_NODE.id || lower === MAIN ? a.mid : isOwn(lower) ? a.left + 22 : a.right - 22;
  const points: Point[] = [[x, a.bottom]];
  for (let level = Math.max(2, LEVEL[upper] + 1); level < LEVEL[lower]; level += 1) {
    const row = rowOf(boxes, level);
    if (!row) continue;
    const detour = (lane: number) => Math.abs(lane - x) + Math.abs(b.mid - lane) + Math.abs(lane - x) / 1000;
    const lane = row.lanes.reduce((best, item) => (detour(item) < detour(best) ? item : best));
    points.push([x, row.top - PASS], [lane, row.top - PASS]);
    x = lane;
  }
  points.push([x, b.top - ARRIVE], [b.mid, b.top - ARRIVE], [b.mid, b.top]);
  return trace(points);
};
// Jede Verbindung einmal, gleich an welchem Ende sie genannt ist.
const PAIRS = [...new Set(SYSTEM_NODES.flatMap((node) => node.links.map((link) => [node.id, link].sort().join("|"))))].map((pair) => pair.split("|"));

const useBoxes = (on: boolean) => {
  const plan = useRef<HTMLDivElement>(null);
  const [boxes, setBoxes] = useState<Boxes>({});
  useLayoutEffect(() => {
    const node = plan.current;
    if (!on || !node) return;
    const measure = () => {
      const frame = node.getBoundingClientRect();
      const next: Boxes = {};
      node.querySelectorAll<HTMLElement>("[data-node]").forEach((item) => {
        const box = item.getBoundingClientRect();
        const left = Math.round(box.left - frame.left);
        const right = Math.round(box.right - frame.left);
        next[item.dataset.node ?? ""] = { left, right, top: Math.round(box.top - frame.top), bottom: Math.round(box.bottom - frame.top), mid: Math.round((left + right) / 2) };
      });
      setBoxes(next);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [on]);
  return [plan, boxes] as const;
};

// Direkt unter dem angetippten Kasten braucht die Erklärung keinen eigenen Titel.
const Info = ({ node, bare }: { node: SystemNode; bare?: boolean }) => (
  <div className="pv-map__info">
    {bare ? null : <h4>{node.name}</h4>}
    <p>{node.text}</p>
    {node.id === HEAD_NODE.id ? null : <p className="pv-map__links"><span>Verbunden mit</span> {node.links.map((id) => nodeOf(id).name).join(", ")}</p>}
  </div>
);

export const Blueprint = () => {
  const roomy = useMinWidth(1200);
  const [plan, boxes] = useBoxes(roomy);
  const [pick, setPick] = useState(HEAD_NODE.id);
  const chosen = nodeOf(pick);
  // Auf schmalen Bildschirmen klappt die Erklärung in der Zeile auf. Der angetippte Baustein bleibt dabei an seiner Stelle.
  const touched = useRef<{ node: HTMLElement; top: number } | null>(null);
  useLayoutEffect(() => {
    const last = touched.current;
    touched.current = null;
    if (last && !roomy) window.scrollBy({ top: last.node.getBoundingClientRect().top - last.top, behavior: "instant" });
  }, [pick, roomy]);

  // Der Baum der Projekte ist deutlicher gezeichnet als die Leitungen zu Agenten und Servern.
  const [tree, deep] = useMemo(() => {
    const isTree = ([one, two]: string[]) => one === HEAD_NODE.id ? LEVEL[two] < 3 : two === HEAD_NODE.id && LEVEL[one] < 3;
    const draw = (pairs: string[][]) => pairs.map(([one, two]) => wire(boxes, one, two)).join("");
    return [draw(PAIRS.filter(isTree)), draw(PAIRS.filter((pair) => !isTree(pair)))];
  }, [boxes]);
  const lit = useMemo(() => chosen.links.map((id) => ({ id, path: wire(boxes, chosen.id, id), back: LEVEL[id] < LEVEL[chosen.id] })), [boxes, chosen]);

  const button = (node: SystemNode, kind: string) => {
    const state = node.id === pick ? " is-picked" : chosen.links.includes(node.id) ? " is-linked" : pick === HEAD_NODE.id ? "" : " is-off";
    const Icon = ICONS[node.id];
    return (
      <button
        type="button"
        data-node={node.id}
        className={`pv-node pv-node--${kind}${state}`}
        aria-pressed={node.id === pick}
        onClick={(event) => {
          touched.current = { node: event.currentTarget, top: event.currentTarget.getBoundingClientRect().top };
          setPick(node.id);
        }}
      >
        {kind === "head" ? <img loading="lazy" src={FOUNDER.avatar} alt="" width={64} height={64} decoding="async" /> : null}
        {kind === "main" || kind === "project" ? <img loading="lazy" src={kind === "main" ? projectOf(node.id).shotSmall : projectOf(node.id).shotTiny} alt="" width={300} height={188} decoding="async" /> : null}
        {Icon ? <Icon size={20} aria-hidden="true" /> : null}
        <span><strong>{node.name}</strong><small>{node.line}</small></span>
      </button>
    );
  };

  return (
    <div className="pm-wrap">
      <Reveal>
        <div id="aufbau" className={`pv-map${pick === HEAD_NODE.id ? " is-home" : ""}`} role="group" aria-labelledby="pv-map-title">
          <div className="pv-map__plan" ref={plan}>
            {roomy ? (
              <svg className="pv-map__wires" aria-hidden="true">
                <path className="pv-map__base pv-map__base--deep" d={deep} />
                <path className="pv-map__base" d={tree} />
                {lit.map((item) => <path key={`${pick}-${item.id}`} className={`pv-map__lit${item.back ? " is-back" : ""}`} d={item.path} pathLength={1} />)}
              </svg>
            ) : null}
            <div className="pv-map__intro">
              <h3 id="pv-map-title">So hängt alles zusammen.</h3>
              <p>Ganz oben Digital-Perfect, darunter unsere Projekte, die Agenten, die mitarbeiten, und die Server, auf denen alles läuft. {roomy ? "Klick" : "Tippe"} auf einen Baustein, dann siehst du, womit er verbunden ist.</p>
            </div>
            <div className="pv-map__root">
              {button(HEAD_NODE, "head")}
              {!roomy && pick === HEAD_NODE.id ? <Info node={chosen} bare /> : null}
              {button(nodeOf(MAIN), "main")}
              {!roomy && pick === MAIN ? <Info node={chosen} bare /> : null}
            </div>
            {roomy ? <div className="pv-map__side" aria-live="polite"><Info node={chosen} /></div> : null}
            {ROWS.map((row) => (
              <div key={row.key} className={`pv-map__row pv-map__row--${row.key}`} role="group" aria-labelledby={`pv-map-${row.key}`}>
                <p id={`pv-map-${row.key}`}><span>{row.title}</span></p>
                <ul>
                  {row.nodes.map((node) => <li key={node.id}>{button(node, row.key === "own" || row.key === "client" ? "project" : "system")}</li>)}
                </ul>
                {!roomy && row.nodes.some((node) => node.id === pick) ? <Info node={chosen} /> : null}
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
};
