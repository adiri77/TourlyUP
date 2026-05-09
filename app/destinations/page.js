import { destinations } from "../site-data";
import { EnquiryBand, PageHero, Rating, SiteShell } from "../site-components";

export const metadata = {
  title: "Destinations - Tourly UP",
  description: "Explore Uttar Pradesh destinations including Varanasi, Ayodhya, Prayagraj, Chitrakoot, Mirzapur, Lucknow, Kanpur, and Agra.",
};

export default function DestinationsPage() {
  return (
    <SiteShell>
      <main>
        <PageHero
          eyebrow="UP destinations"
          title="Plan Every Important City In One Smooth Route"
          text="Choose your city, then let our local team suggest cab timing, darshan flow, hotel area, and sightseeing stops around your travel date."
        />

        <section className="page-section">
          <div className="container">
            <ul className="destination-grid">
              {destinations.map((destination) => (
                <li key={destination.slug}>
                  <a className="destination-card" href={`/destinations/${destination.slug}`}>
                    <figure>
                      <img src={`/assets/images/${destination.image}`} alt={destination.alt} />
                    </figure>
                    <div>
                      <Rating />
                      <p className="card-subtitle">{destination.country}</p>
                      <h2 className="h3">{destination.title}</h2>
                      <p>{destination.text}</p>
                      <span>{destination.duration}</span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <EnquiryBand />
      </main>
    </SiteShell>
  );
}
