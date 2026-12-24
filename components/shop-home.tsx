import Image from "next/image";
import Link from "next/link";
import { RequestForm } from "@/components/request-form";
import { ShopHeroMedia } from "@/components/shop-hero-media";
import { StatFigure } from "@/components/stat-figure";
import { homeLede, offers } from "@/lib/content";
import { fillPhotos, haulPhoto, offerPhotos } from "@/lib/media";

const stickers = ["All motorcycles", "Harley work", "Winter storage", "Group haul"];

export function ShopHome() {
  return (
    <>
      <section className="shop-hero">
        <ShopHeroMedia />
        <div className="shop-hero-shade" />
        <div className="shop-wrap shop-hero-grid">
          <div className="shop-hero-copy">
            <ul className="shop-stickers">
              {stickers.map((sticker) => (
                <li key={sticker}>{sticker}</li>
              ))}
            </ul>
            <h1>
              Custom work, run on the bench,
              <br />
              not the <span className="shop-mark">brochure.</span>
            </h1>
            <p className="shop-lede">{homeLede}</p>
            <div className="shop-hero-actions">
              <a className="shop-btn shop-btn-accent" href="#request">
                Start a request
              </a>
              <Link className="shop-btn shop-btn-ghost" href="/haul">
                Request a haul
              </Link>
            </div>
          </div>
          <aside className="shop-seal" aria-label="Almost thirty years on the bench">
            <StatFigure value={30} />
            <p>Years on the bench</p>
            <p>Two builders</p>
          </aside>
        </div>
      </section>

      <div className="shop-marquee" aria-hidden="true">
        <div className="shop-marquee-track">
          {[0, 1].map((copy) => (
            <p key={copy}>
              Service · Builds · Storage · Haul · Pickup · Harley work · All
              motorcycles ·&nbsp;
            </p>
          ))}
        </div>
      </div>

      <section className="shop-reel" aria-label="Harley-Davidson motorcycles">
        {fillPhotos.map((photo) => (
          <figure className="shop-reel-frame" key={photo.src}>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(min-width: 60rem) 33vw, 100vw"
            />
          </figure>
        ))}
      </section>

      <section className="shop-band shop-band-cream">
        <div className="shop-wrap">
          <h2>Four ways in.</h2>
          <div className="shop-offer-grid">
            {offers.map((offer) => {
              const photo = offerPhotos[offer.path];
              return (
                <Link className="shop-card" key={offer.path} href={offer.path}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(min-width: 40rem) 40vw, 100vw"
                  />
                  <h3>{offer.title}</h3>
                  <p>{offer.copy}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="shop-band shop-band-dark">
        <div className="shop-wrap shop-split">
          <div>
            <h2>The group can travel. The bikes can go ahead.</h2>
            <p className="shop-lede">
              Hot shot one bike or a group of bikes to a destination such as
              Sturgis or Daytona. Pickup and delivery for service uses the same
              shop.
            </p>
            <Link className="shop-btn shop-btn-accent" href="/haul">
              See how a haul runs
            </Link>
          </div>
          <div className="shop-haul-visual">
            <figure className="shop-haul-photo">
              <Image
                src={haulPhoto.src}
                alt={haulPhoto.alt}
                width={haulPhoto.width}
                height={haulPhoto.height}
                sizes="(min-width: 60rem) 40vw, 100vw"
              />
            </figure>
            <ol className="shop-plays">
              <li>Request the run</li>
              <li>Shop collects the bikes</li>
              <li>Bikes travel on the trailer</li>
              <li>Drop-off at the destination</li>
            </ol>
          </div>
        </div>
      </section>

      <section className="shop-band shop-band-paper" id="request">
        <div className="shop-wrap">
          <h2>Start a request</h2>
          <p className="shop-lede">
            Phone and email are not published on this site yet. Compose the
            request here and copy it for when those details go up.
          </p>
          <RequestForm submitLabel="Start a request" />
        </div>
      </section>
    </>
  );
}
