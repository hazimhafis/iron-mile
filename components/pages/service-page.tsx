import { PlaceholderFigure } from "@/components/placeholder-figure";
import { RequestForm } from "@/components/request-form";
import { services } from "@/lib/content";

export function ServicePage() {
  return (
    <>
      <header className="page-hero page-wrap">
        <h1>Service</h1>
        <p className="lede">
          Nine service offerings · all motorcycles · Harley work welcome
        </p>
      </header>
      <section className="page-wrap">
        <PlaceholderFigure
          priority
          photo="streetBob"
          alt="Harley-Davidson Street Bob used as a placeholder for service work"
          caption="Placeholder photo for service. Shop photos are not on file yet. Street Bob. Livioandronico2013, CC BY-SA 4.0."
        />
      </section>
      <section className="page-wrap service-list">
        {services.map((service) => (
          <article className="service-item" key={service.title}>
            <h2>{service.title}</h2>
            <p>{service.copy}</p>
          </article>
        ))}
      </section>
      <section className="section page-wrap" id="request">
        <h2>Request service</h2>
        <p className="lede">
          Name the bike and the work. If you want pickup, say so in the request.
        </p>
        <RequestForm defaultIntent="service" submitLabel="Request service" />
      </section>
    </>
  );
}
