import { Loom } from "@/components/loom";
import { site } from "@/content/site";

export default function Home() {
  return (
    <>
      <h1 className="display">
        <span>Rudhmila</span>
        <span>Hoque</span>
      </h1>
      <p className="lede">{site.intro}</p>
      <section className="index-section" aria-labelledby="selected-work">
        <div className="rule" aria-hidden="true" />
        <h2 id="selected-work" className="index-heading">
          Selected work
        </h2>
        <Loom />
      </section>
    </>
  );
}
