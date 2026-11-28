import { useParams } from "react-router-dom";
import LegalPageTemplate from "@/components/legal/LegalPageTemplate";
import { STUDIO_LEGAL_PATHS } from "@/hooks/useLegalPages";
import NotFound from "./NotFound";

// Die Rechtstexte von Creator Studio: /creator-studio/impressum, /datenschutz, /agb, /ki-nutzungsbedingungen, /auftragsverarbeitung.
// Die Texte kommen wie alle Rechtsseiten aus der Verwaltung („Recht & SEO“) und unterliegen derselben Sperre gegen Entwürfe.
const StudioLegal = () => {
  const { doc = "" } = useParams();
  const slug = Object.prototype.hasOwnProperty.call(STUDIO_LEGAL_PATHS, doc) ? STUDIO_LEGAL_PATHS[doc] : undefined;
  return slug ? <LegalPageTemplate slug={slug} /> : <NotFound />;
};

export default StudioLegal;
