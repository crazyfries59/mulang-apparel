import ArabicLanding from "../_components/ArabicLanding";
import { STREETWEAR, arabicMetadata } from "../_components/content";

export const metadata = arabicMetadata(STREETWEAR);

export default function ArabicStreetwearPage() {
  return <ArabicLanding page={STREETWEAR} />;
}
