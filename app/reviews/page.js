import { testimonials } from "../site-data";
import { EnquiryBand, PageHero, SiteShell } from "../site-components";

export const metadata = {
  title: "Traveller Reviews - Tourly UP",
  description: "Read traveller feedback for Uttar Pradesh cab tours, pilgrimage routes, and family travel packages.",
};

export default function ReviewsPage() {
  return (
    <SiteShell>
      <main>
        <PageHero
          eyebrow="Traveller reviews"
          title="Trusted By Families, Pilgrims, And UP Visitors"
          text="Real route planning, driver support, and clear communication are what make travellers comfortable before they book."
        />

        <section className="testimonials page-section">
          <div className="container">
            <ul className="testimonial-list">
              {testimonials.map((testimonial) => (
                <li key={testimonial.name}>
                  <div className={`testimonial-card${testimonial.featured ? " featured" : ""}`}>
                    <div className="testimonial-rating">★★★★★</div>
                    <p>“{testimonial.text}”</p>
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.trip}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <EnquiryBand title="Plan a route travellers already trust" />
      </main>
    </SiteShell>
  );
}
