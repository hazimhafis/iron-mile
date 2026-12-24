import { PlaceholderFigure } from "@/components/placeholder-figure";
import { RequestForm } from "@/components/request-form";

export function BuildsPage() {
  return (
    <>
      <header className="page-hero page-wrap">
        <h1>Builds with a long bench behind them.</h1>
      </header>
      <section className="page-wrap build-list">
        <article className="build-item build-item-lead">
          <h2>Full motor and performance</h2>
          <p>
            Engine work and performance builds for riders who want the bike to
            do more than it did when it arrived.
          </p>
        </article>
        <article className="build-item">
          <h2>Custom audio</h2>
          <p>Sound that belongs on the bike, fitted as part of the build.</p>
        </article>
        <article className="build-item">
          <h2>Cosmetics</h2>
          <p>Finish, stance, and the details people notice at a glance.</p>
        </article>
        <article className="build-item build-item-photo">
          <PlaceholderFigure
            priority
            photo="springer"
            alt="Harley-Davidson Softail Springer used as a placeholder for a finished build"
            caption="Placeholder photo for a finished build. Shop photos are not on file yet. Softail Springer. Pierre André Leclercq, CC BY 4.0."
          />
        </article>
        <article className="build-item">
          <h2>Suspension and brakes</h2>
          <p>Handling and stopping, specified with the rest of the build.</p>
        </article>
        <article className="build-item">
          <h2>Wheels and tires</h2>
          <p>The contact patch, chosen to match the bike that leaves the shop.</p>
        </article>
        <article className="build-item">
          <h2>Detailing after the build</h2>
          <p>A full detail so the bike is presented, not just assembled.</p>
        </article>
      </section>
      <section className="section page-wrap" id="request">
        <h2>Discuss a build</h2>
        <p className="lede">
          Describe the bike and the direction. The shop works on all
          motorcycles, with a passion for Harley-Davidson machines.
        </p>
        <RequestForm defaultIntent="build" submitLabel="Discuss a build" />
      </section>
    </>
  );
}
