import { packages } from "../site-data";
import { EnquiryBand, PackageMeta, PageHero, Rating, SiteShell } from "../site-components";

export const metadata = {
  title: "UP Travel Packages - Tourly UP",
  description: "Compare Uttar Pradesh travel packages for pilgrimage, family trips, heritage routes, and private cab tours.",
};

export default function PackagesPage() {
  return (
    <SiteShell>
      <main>
        <PageHero
          eyebrow="Travel packages"
          title="Ready Packages That We Customize Around Your Budget"
          text="Start with a proven route, then adjust cab type, pickup city, hotel category, sightseeing pace, and trip duration with our advisor."
        />

        <section className="package page-section">
          <div className="container">
            <ul className="package-list">
              {packages.map((item) => (
                <li key={item.title}>
                  <div className="package-card">
                    <figure className="card-banner">
                      <img src={`/assets/images/${item.image}`} alt={item.alt} loading="lazy" />
                    </figure>

                    <div className="card-content">
                      <h2 className="h3 card-title">{item.title}</h2>
                      <p className="card-text">{item.text}</p>
                      <PackageMeta duration={item.duration} location={item.location} />
                      <ul className="package-includes">
                        {item.includes.map((include) => (
                          <li key={include}>{include}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="card-price">
                      <div className="wrapper">
                        <p className="reviews">{item.reviews}</p>
                        <Rating />
                      </div>
                      <p className="price">
                        {item.price}
                        <span>/ per person</span>
                      </p>
                      <a href="/contact#lead-form" className="btn btn-secondary">
                        Get Quote
                      </a>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <EnquiryBand title="Want hotel, cab, and darshan timing together?" />
      </main>
    </SiteShell>
  );
}
