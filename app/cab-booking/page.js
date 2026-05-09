import { cabRoutes } from "../site-data";
import { EnquiryBand, Icon, PageHero, SiteShell } from "../site-components";

export const metadata = {
  title: "Outstation Cab Booking In Uttar Pradesh - Tourly UP",
  description: "Book private outstation cabs for Varanasi, Ayodhya, Prayagraj, Agra, Chitrakoot, Mirzapur, Lucknow, and Kanpur routes.",
};

export default function CabBookingPage() {
  return (
    <SiteShell>
      <main>
        <PageHero
          eyebrow="Private cab booking"
          title="Book Reliable Outstation Cabs Across Uttar Pradesh"
          text="Get point-to-point cab routes, pilgrimage circuits, airport pickup, family trips, and custom multi-city travel with local driver support."
        />

        <section className="page-section">
          <div className="container">
            <p className="section-subtitle">Popular routes</p>
            <h2 className="h2 section-title">Fast Quote Routes</h2>
            <ul className="route-list">
              {cabRoutes.map(([route, duration, text]) => (
                <li className="route-card" key={route}>
                  <div className="route-icon">
                    <Icon name="car-outline" />
                  </div>
                  <div>
                    <h3>{route}</h3>
                    <p>{text}</p>
                  </div>
                  <span>{duration}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="page-section soft">
          <div className="container">
            <p className="section-subtitle">Cab options</p>
            <h2 className="h2 section-title">Choose The Car Type You Need</h2>
            <ul className="info-grid">
              {["Sedan for couples", "SUV for families", "Tempo traveller for groups", "Premium cab on request"].map((item) => (
                <li className="info-card" key={item}>
                  <h3>{item}</h3>
                  <p>Driver details, pickup timing, route inclusions, and approximate pricing are shared before confirmation.</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <EnquiryBand title="Get a cab quote for your exact route" />
      </main>
    </SiteShell>
  );
}
