import Image from "next/image";
import { CookieBar } from "@/components/site/cookie-bar";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

type EventItem = {
  id: string;
  date: string;
  title: string;
  venue: string;
  image?: string;
  alt?: string;
};

const events: EventItem[] = [
  {
    id: "season-2026",
    date: "TBA → TBA",
    title: "2026 SEASON",
    venue: "TBA",
    image: "/images/events/season-2026.jpg",
    alt: "2026 season event poster",
  },
  {
    id: "soon",
    date: "TBA",
    title: "SOON",
    venue: "TBA",
  },
];

export default function EventsPage() {
  return (
    <>
      <SiteHeader />

      <main className="events-page">
        <section className="events-page__hero container-shell">
          <h1 className="events-page__title font-hand-site">EVENTS</h1>
        </section>

        <section className="events-page__list container-shell">
          {events.map((event) => (
            <article key={event.id} className="events-page__row">
              <div className="events-page__content">
                <p className="events-page__date">{event.date}</p>
                <h2 className="events-page__headline">{event.title}</h2>
                <p className="events-page__venue">{event.venue}</p>
              </div>

              <div className="events-page__poster-wrap">
                {event.image ? (
                  <Image
                    src={event.image}
                    alt={event.alt ?? event.title}
                    width={760}
                    height={760}
                    className="events-page__poster"
                    priority={event.id === "season-2026"}
                  />
                ) : (
                  <div
                    className="events-page__poster-spacer"
                    aria-hidden="true"
                  />
                )}
              </div>
            </article>
          ))}
        </section>

        <SiteFooter />
      </main>

      <CookieBar />
    </>
  );
}
