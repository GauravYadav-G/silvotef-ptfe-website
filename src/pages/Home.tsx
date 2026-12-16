import { Hero } from "../components/Hero";
import { Range } from "../components/Range";
import {
  Commitment,
  CtaBand,
  DirectorTeaser,
  ExportLanes,
  FAQ,
  Intro,
  KeyApplications,
  Process,
  PtfeAdvantages,
  Ribbon,
  StatsBand,
} from "../components/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Ribbon />
      <Intro />
      <Commitment />
      <StatsBand />
      <Range />
      <PtfeAdvantages />
      <KeyApplications />
      <Process />
      <ExportLanes />
      <DirectorTeaser />
      <FAQ />
      <CtaBand />
    </>
  );
}
