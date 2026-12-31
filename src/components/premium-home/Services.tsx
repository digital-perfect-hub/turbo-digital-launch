import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Automations } from "./Automations";
import { Film } from "./Film";
import { Reveal } from "./motion";
import { Frame } from "./Window";
import { FIELDS, FILMS, SOFTWARE_VIEW, projectOf } from "./content";

/**
 * Leistungen auf der Startseite: zuerst der Film, wie bei uns Software entsteht, dann vier Bereiche als große Zeilen, Software zuerst und
 * mit einer echten Ansicht. Jede Zeile nennt, was dazugehört, an welchen Projekten es zu sehen ist und welche Leistungsseite mehr erklärt.
 * Darunter drei Automatisierungen, die bei uns laufen (Automations.tsx).
 */
type Field = (typeof FIELDS)[number];

const Skills = ({ field }: { field: Field }) => (
  <ul className="pv-field__skills" aria-label={`Leistungen: ${field.title}`}>
    {field.skills.map((skill) => <li key={skill}>{skill}</li>)}
  </ul>
);

// Der Pfeil bleibt beim letzten Wort, auch wenn der Text umbricht.
const WithArrow = ({ text }: { text: string }) => {
  const cut = text.lastIndexOf(" ") + 1;
  return <>{text.slice(0, cut)}<span className="pv-keep">{text.slice(cut)} <ArrowRight size={16} aria-hidden="true" /></span></>;
};

const Proof = ({ field }: { field: Field }) => (
  <div className="pv-field__proof">
    <p>
      <span>Zu sehen an</span>
      {field.proof.map((id) => <a key={id} href={`#projekt-${id}`}>{projectOf(id).name}</a>)}
    </p>
    <ul>
      {field.links.map((link) => (
        <li key={link.href}><Link to={link.href}><WithArrow text={link.label} /></Link></li>
      ))}
    </ul>
  </div>
);

const Fields = () => (
  <ul className="pv-fields">
    {FIELDS.map((field) => (
      <li key={field.key} className={`pv-field pv-field--${field.key}`}>
        <Reveal className="pv-field__in">
          <h3>{field.title}</h3>
          <div className="pv-field__text">
            <p>{field.text}</p>
            <Skills field={field} />
          </div>
          <Proof field={field} />
          {field.key === "software" ? <Frame className="pv-field__view" view={SOFTWARE_VIEW} sizes="(min-width: 960px) 600px, 88vw" /> : null}
        </Reveal>
      </li>
    ))}
  </ul>
);

export const Services = () => (
  <section id="leistungen" className="pm-section pm-light pv-serv" aria-labelledby="pm-services-title">
    <div className="pm-wrap">
      <div className="pv-head">
        <Reveal>
          <h2 id="pm-services-title" className="pm-h2">Wir bauen, was hinter der Website steckt.</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="pm-body">
            Eine Website allein ist noch kein Geschäftsmodell. Erst wenn Inhalte, Anfragen, Zahlungen und Abläufe zusammenspielen, kann sie
            Geld verdienen und dir Arbeit abnehmen. Dafür gibt es vier Bereiche, einzeln oder zusammen, und immer denselben Ansprechpartner.
          </p>
          <Link className="pm-textlink" to="/leistungen">Alle Leistungen im Überblick <ArrowRight size={16} aria-hidden="true" /></Link>
        </Reveal>
      </div>
      <Film film={FILMS.ein}>
        <a className="pv-film__more" href="#kontakt">Erzähl uns, was du vorhast <ArrowRight size={17} aria-hidden="true" /></a>
      </Film>
      <Fields />
      <Automations />
    </div>
  </section>
);
