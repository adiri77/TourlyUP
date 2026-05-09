import { EnquiryBand, PageHero, SiteShell } from "../site-components";

export const metadata = {
  title: "About Tourly UP - Local Uttar Pradesh Travel Planners",
  description: "Tourly UP plans private cab tours, pilgrimage routes, and local sightseeing across Uttar Pradesh from Varanasi.",
};

export default function AboutPage() {
  return (
    <SiteShell>
      <main>
        <PageHero
          eyebrow="About us"
          title="Local Travel Planning For Real Uttar Pradesh Routes"
          text="We help travellers plan practical cab routes, darshan timing, hotel areas, and sightseeing flow across Varanasi, Ayodhya, Prayagraj, Agra, and nearby UP cities."
        />

        <section className="page-section">
          <div className="container split-layout">
            <div>
              <p className="section-subtitle">Why we exist</p>
              <h2 className="h2 section-title">Trips Feel Better When A Local Team Plans The Route</h2>
              <p className="section-text">
                Many UP trips fail because timing, local traffic, temple queues, hotel location, and intercity travel
                are planned separately. Tourly brings those details together before the journey begins. We help you
                decide the best start time, route order, cab type, pickup point, hotel area, meal breaks, and
                sightseeing pace before booking. Our planning is made for real Uttar Pradesh travel, where a small
                delay at one temple, station, toll, or market can change the whole day. We guide travellers on what
                to cover first, where to pause, how much time to keep for darshan, and when to avoid crowded roads.
                For families, elders, children, and small groups, we keep the route comfortable instead of rushed.
                For first-time visitors, we explain the practical flow clearly so there is less confusion after
                arrival. You get transparent cab guidance, realistic route expectations, and local support before
                confirming the trip. From Varanasi and Ayodhya to Prayagraj, Chitrakoot, Mirzapur, Lucknow, Kanpur,
                and Agra, our goal is to make every journey feel organized, calm, and worth remembering. 
              </p>
            </div>
            <ul className="info-grid compact">
              {[
                ["Transparent planning", "You know pickup, route, cab type, inclusions, and expected cost before booking."],
                ["Family-friendly support", "We plan realistic timings for elders, children, and group travellers."],
                ["Local route knowledge", "Our routes are built around actual travel flow, not generic map distance."],
                ["Fast response", "A travel advisor responds with route suggestions within 24 hours."],
              ].map(([title, text]) => (
                <li className="info-card" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <EnquiryBand title="Talk to a local UP travel advisor" />
      </main>
    </SiteShell>
  );
}
