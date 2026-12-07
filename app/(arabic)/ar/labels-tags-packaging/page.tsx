import ArabicLanding from "../_components/ArabicLanding";
import { arabicMetadata } from "../_components/content";
import { PACKAGING } from "../_components/service-content";

export const metadata = arabicMetadata(PACKAGING);

export default function ArabicPackagingPage() {
  return <ArabicLanding page={PACKAGING} />;
}
