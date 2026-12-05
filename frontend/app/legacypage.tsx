import LegacyHeader from "./components/legacy/LegacyHeader";
import EditionSection from "./components/legacy/EditionSection";
import ClosingBanner from "./components/legacy/ClosingBanner";

export default function Legacy() {
  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,#F8FCFF_0%,rgba(152,212,255,0.905882)_50.48%,#D8EDFF_100%)]">
      <LegacyHeader />
      <EditionSection />
      <ClosingBanner />
    </main>
  );
}
