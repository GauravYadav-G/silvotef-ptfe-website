import { useQueryParam } from "../router";
import { Specifier } from "../components/Specifier";
import { PageHero } from "../components/PageHero";
import { CtaBand } from "../components/Sections";

export default function SpecifyPage() {
  const family = useQueryParam("family");
  return (
    <>
      <PageHero
        kicker="Specify a cable"
        title="Build the line."
        intro="Pick a family, a wall, a conductor and a colour. The cross-section updates as you choose, and every line you add goes into one enquiry."
        crumbs={[{ label: "Specify" }]}
      />
      <Specifier key={family ?? "none"} initialFamily={family ?? undefined} />
      <CtaBand />
    </>
  );
}
