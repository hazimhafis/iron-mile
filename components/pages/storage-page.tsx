import { PlaceholderFigure } from "@/components/placeholder-figure";
import { RequestForm } from "@/components/request-form";
import { StorageFaq } from "@/components/storage-faq";

export function StoragePage() {
  return (
    <>
      <header className="page-hero page-wrap">
        <h1>Where does the bike wait out winter?</h1>
        <p className="lede">
          Climate-controlled storage, including winter storage. Straight answers
          below. Rates and the street address are not published yet.
        </p>
      </header>
      <section className="page-wrap">
        <PlaceholderFigure
          priority
          photo="streetGlide"
          alt="Harley-Davidson Street Glide used as a placeholder for a stored bike"
          caption="Placeholder photo for storage. Shop photos are not on file yet. Street Glide. Chris Woodrich, CC BY-SA 4.0."
        />
      </section>
      <section className="page-wrap">
        <StorageFaq />
      </section>
      <section className="section page-wrap" id="request">
        <h2>Ask about storage</h2>
        <RequestForm defaultIntent="storage" submitLabel="Ask about storage" />
      </section>
    </>
  );
}
