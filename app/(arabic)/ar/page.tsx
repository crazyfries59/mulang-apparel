import ArabicLanding from "./_components/ArabicLanding";
import ArabicOrderOptions from "./_components/ArabicOrderOptions";
import { HOME, arabicMetadata } from "./_components/content";

export const metadata = arabicMetadata(HOME);

export default function ArabicHomePage() {
  return <ArabicLanding page={HOME} afterHero={<ArabicOrderOptions />} />;
}
