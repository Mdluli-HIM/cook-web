import Image from "next/image";
import Link from "next/link";
import { CookieBar } from "@/components/site/cookie-bar";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

type Photo = {
  src: string;
  alt: string;
  className?: string;
};

function AboutPhoto({ src, alt, className = "" }: Photo) {
  return (
    <figure className={`about-photo ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={900}
        height={1200}
        className="about-photo__img"
      />
    </figure>
  );
}

const muchOfThisPhotos: Photo[] = [
  {
    src: "/images/about-paput-images/food-1.jpg",
    alt: "Drinks on a table",
    className: "about-photo--tilt-left-lg",
  },
  {
    src: "/images/about-paput-images/food-2.jpg",
    alt: "Loaded fries or nachos",
    className: "about-photo--tilt-left-sm",
  },
  {
    src: "/images/about-paput-images/food-3.jpg",
    alt: "Burger patties on grill",
    className: "about-photo--straight",
  },
  {
    src: "/images/about-paput-images/food-4.jpg",
    alt: "Prepared dish in hands",
    className: "about-photo--tilt-right-sm",
  },
  {
    src: "/images/about-paput-images/food-5.jpg",
    alt: "Sweet potato fries",
    className: "about-photo--tilt-right-lg",
  },
];

const especiallyThesePhotos: Photo[] = [
  {
    src: "/images/about-paput-images/dog-1.jpg",
    alt: "Black dog at Cook",
    className: "about-photo--tilt-left-md",
  },
  {
    src: "/images/about-paput-images/dog-2.jpg",
    alt: "Brown dog sitting",
    className: "about-photo--straight",
  },
  {
    src: "/images/about-paput-images/dog-3.jpg",
    alt: "White dog in arms",
    className: "about-photo--tilt-right-sm",
  },
  {
    src: "/images/about-paput-images/dog-4.jpg",
    alt: "Small brown dog resting",
    className: "about-photo--tilt-right-lg",
  },
];

export default function AboutCookPage() {
  return (
    <>
      <SiteHeader />

      <main className="about-cook-page">
        <section className="about-cook__section about-cook__section--intro">
          <div className="container-shell about-cook__intro-grid">
            <div className="about-cook__intro-copy">
              <p className="about-cook__lead">
                Cook is a beach bar and restaurant in the Port of Mahón, on the
                island of Menorca. Since 2016, we&apos;ve been dedicated to what
                we do best: <strong>hamburgers.</strong>
              </p>
            </div>

            <div className="about-cook__intro-art">
              <AboutPhoto
                src="/images/about-paput-images/intro-kitchen.jpg"
                alt="Burger being assembled in Cook kitchen"
                className="about-cook__intro-card"
              />
            </div>
          </div>
        </section>

        <section className="about-cook__section about-cook__section--party">
          <div className="container-shell about-cook__party-grid">
            <div className="about-cook__party-cards">
              <AboutPhoto
                src="/images/about-paput-images/party-1.jpg"
                alt="People enjoying Cook"
                className="about-cook__party-card about-cook__party-card--front"
              />
              <AboutPhoto
                src="/images/about-paput-images/party-2.jpg"
                alt="Party moment at Cook"
                className="about-cook__party-card about-cook__party-card--back"
              />
            </div>

            <div className="about-cook__party-copy">
              <p className="about-cook__body">
                During the season, we celebrate everything, throw parties and
                invent saints, with <strong>live DJ</strong> sessions to set the
                mood with good music and enhance your experience.
              </p>
            </div>
          </div>
        </section>

        <section className="about-cook__section about-cook__section--all">
          <div className="container-shell about-cook__all-wrap">
            <h2 className="about-cook__section-heading about-cook__section-heading--all">
              WE ARE ALL OF THIS
            </h2>

            <div className="about-cook__all-stack">
              <AboutPhoto
                src="/images/about-paput-images/all-1.jpg"
                alt="People raising drinks outside"
                className="about-photo--all-1"
              />

              <AboutPhoto
                src="/images/about-paput-images/all-2.jpg"
                alt="Cook sign"
                className="about-photo--all-2"
              />

              <AboutPhoto
                src="/images/about-paput-images/all-3.jpg"
                alt="Live music at Cook"
                className="about-photo--all-3"
              />

              <AboutPhoto
                src="/images/about-paput-images/all-4.jpg"
                alt="Cook wooden structure"
                className="about-photo--all-4"
              />
            </div>
          </div>
        </section>

        <section className="about-cook__section">
          <div className="container-shell">
            <h2 className="about-cook__section-heading">MUCH OF THIS</h2>

            <div className="about-cook__gallery about-cook__gallery--five">
              {muchOfThisPhotos.map((photo) => (
                <AboutPhoto key={photo.src} {...photo} />
              ))}
            </div>
          </div>
        </section>

        <section className="about-cook__section">
          <div className="container-shell">
            <h2 className="about-cook__section-heading about-cook__section-heading--sentence">
              And especially these
            </h2>

            <div className="about-cook__gallery about-cook__gallery--four about-cook__gallery--dogs">
              {especiallyThesePhotos.map((photo) => (
                <AboutPhoto key={photo.src} {...photo} />
              ))}
            </div>

            <div className="about-cook__closing">
              <p className="about-cook__closing-copy">
                Cook isn&apos;t just a place to come and eat, hang out, and
                listen to good music. Now we also deliver to your home.
              </p>

              <div className="about-cook__closing-cta">
                <Link
                  href="/place-order"
                  className="pill-button pill-button--hero"
                >
                  PLACE ORDER
                </Link>
              </div>
            </div>
          </div>
        </section>

        <SiteFooter />
      </main>

      <CookieBar />
    </>
  );
}
