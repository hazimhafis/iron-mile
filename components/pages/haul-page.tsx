import { PlaceholderFigure } from "@/components/placeholder-figure";
import { RequestForm } from "@/components/request-form";
import { haulStages } from "@/lib/content";

export function HaulPage() {
  return (
    <>
      <header className="page-hero page-wrap">
        <h1>You ride the week. The bikes can travel ahead.</h1>
        <p className="lede">
          Haul one bike or a group of bikes to the destination and drop them
          off. Pickup and delivery for service is available too.
        </p>
      </header>
      <section className="page-wrap">
        <PlaceholderFigure
          priority
          photo="fxdx"
          alt="Harley-Davidson Super Glide Sport used as a placeholder for a haul bike"
          caption="Placeholder photo for the haul. Shop photos are not on file yet. Super Glide Sport. Dave_S., CC BY 2.0."
        />
      </section>
      <section className="page-wrap haul-list">
        {haulStages.map((stage) => (
          <article className="stage" key={stage.label}>
            <p className="stage-label">{stage.label}</p>
            <div>
              <h2>{stage.title}</h2>
              <p>{stage.copy}</p>
            </div>
          </article>
        ))}
      </section>
      <section className="section page-wrap" id="request">
        <h2>Request a haul</h2>
        <RequestForm defaultIntent="haul" submitLabel="Request a haul" />
      </section>
    </>
  );
}
