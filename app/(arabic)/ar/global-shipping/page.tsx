import ArabicLanding from "../_components/ArabicLanding";
import { arabicMetadata } from "../_components/content";
import { SHIPPING } from "../_components/service-content";

export const metadata = arabicMetadata(SHIPPING);

export default function ArabicShippingPage() {
  return <ArabicLanding page={SHIPPING} />;
}
