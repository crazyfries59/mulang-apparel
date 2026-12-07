import ArabicLanding from "../_components/ArabicLanding";
import { TSHIRTS, arabicMetadata } from "../_components/content";

export const metadata = arabicMetadata(TSHIRTS);

export default function ArabicTShirtPage() {
  return <ArabicLanding page={TSHIRTS} />;
}
