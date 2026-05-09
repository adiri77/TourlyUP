import { notFound } from "next/navigation";
import { destinations } from "../../site-data";
import { EnquiryBand, PageHero, SiteShell } from "../../site-components";

export function generateStaticParams() {
  return destinations.map((destination) => ({ slug: destination.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const destination = destinations.find((item) => item.slug === slug);

  if (!destination) return {};

  return {
    title: `${destination.country} Travel Package - Tourly UP`,
    description: `${destination.text} Plan private cab, itinerary, local sightseeing, and hotel guidance for ${destination.country}.`,
  };
}

export default async function DestinationDetailPage({ params }) {
  const { slug } = await params;
  const destination = destinations.find((item) => item.slug === slug);

  if (!destination) notFound();

  return (
    <SiteShell>
      <main>
        <PageHero eyebrow={destination.country} title={destination.title} text={destination.text} image={destination.image} />

        <section className="page-section">
          <div className="container split-layout detail-layout">
            <div className="detail-intro">
              <p className="section-subtitle">Route planning</p>
              <h2 className="h2 section-title">What We Arrange For {destination.country}</h2>
              <p className="section-text">
                Our advisor helps you set the right start time, route order, cab type, and stop duration so the trip
                feels calm instead of rushed.
              </p>
            </div>

            <div className="detail-routes">
              <ul className="info-grid compact">
                {destination.routes.map((route) => (
                  <li className="info-card" key={route}>
                    <h3>{route}</h3>
                    <p>Private cab, flexible pickup, route guidance, and clear pricing before booking.</p>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="detail-panel">
              <img src={`/assets/images/${destination.image}`} alt={destination.alt} />
              <dl>
                <div>
                  <dt>Ideal duration</dt>
                  <dd>{destination.duration}</dd>
                </div>
                <div>
                  <dt>Best for</dt>
                  <dd>{destination.bestFor}</dd>
                </div>
              </dl>
              <a href="/contact#lead-form" className="btn btn-primary detail-panel-btn">
                Plan This Route
              </a>
            </aside>
          </div>
        </section>

        <section className="page-section soft">
          <div className="container">
            <p className="section-subtitle">Places covered</p>
            <h2 className="h2 section-title">Popular Stops In This Route</h2>
            <ul className="pill-list">
              {destination.spots.map((spot) => (
                <li key={spot}>{spot}</li>
              ))}
            </ul>
          </div>
        </section>

        <EnquiryBand title={`Get a custom ${destination.country} plan`} />
      </main>
    </SiteShell>
  );
}
