import ArabicLanding from "../_components/ArabicLanding";
import { HOODIES, arabicMetadata } from "../_components/content";

export const metadata = arabicMetadata(HOODIES);

export default function ArabicHoodiePage() {
  return <ArabicLanding page={HOODIES} />;
}
