import { destinations, galleryImages, packages, testimonials, trustStats } from "./site-data";
import { Icon, LeadForm, PackageMeta, Rating, SiteShell } from "./site-components";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="hero-kicker">Varanasi based UP travel planners</p>
          <h2 className="h1 hero-title">Explore Uttar Pradesh With Local Experts</h2>
          <p className="hero-text">
            Private cab tours, pilgrimage routes, hotel guidance, and local support for Varanasi, Ayodhya, Chitrakoot,
            Prayagraj, Mirzapur, Lucknow, Kanpur, and Agra.
          </p>

          <ul className="hero-proof-list">
            <li>Local UP drivers</li>
            <li>Family pilgrimage routes</li>
            <li>Custom cab packages</li>
          </ul>

          <div className="btn-group">
            <a href="/contact#lead-form" className="btn btn-primary">
              Plan My UP Trip
            </a>
            <a href="tel:+919026201633" className="btn btn-secondary">
              Talk To Expert
            </a>
          </div>
        </div>

        <div className="hero-quote-card" id="lead-form">
          <p className="quote-badge">Free UP route plan in 24 hours</p>
          <h3>Tell us your UP travel plan</h3>
          <p>Share your starting city, dates, and budget. Our advisor will suggest the right cab and route.</p>
          <LeadForm />
          <p className="form-trust">No spam. Free consultation. Response within 24 hours.</p>
        </div>
      </div>
    </section>
  );
}

function TourSearch() {
  return (
    <section className="tour-search">
      <div className="container">
        <form action="" className="tour-search-form">
          <div className="input-wrapper">
            <label htmlFor="destination" className="input-label">
              Which UP route do you need?
            </label>
            <input type="text" name="destination" id="destination" required placeholder="Varanasi to Agra" className="input-field" />
          </div>

          <div className="input-wrapper">
            <label htmlFor="people" className="input-label">Travellers</label>
            <input type="number" name="people" id="people" required placeholder="No. of people" className="input-field" />
          </div>

          <div className="input-wrapper">
            <label htmlFor="checkin" className="input-label">
              Start Date
            </label>
            <input type="date" name="checkin" id="checkin" required className="input-field" />
          </div>

          <div className="input-wrapper">
            <label htmlFor="checkout" className="input-label">
              Return Date
            </label>
            <input type="date" name="checkout" id="checkout" required className="input-field" />
          </div>

          <button type="submit" className="btn btn-secondary">
            Customize UP Trip
          </button>
        </form>
      </div>
    </section>
  );
}

function TrustStrip() {
  return (
    <section className="trust-strip">
      <div className="container">
        <ul className="trust-list">
          {trustStats.map(([value, label]) => (
            <li key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function PopularDestinations() {
  return (
    <section className="popular" id="destination">
      <div className="container">
        <p className="section-subtitle">UP traveller favourites</p>
        <h2 className="h2 section-title">Popular Uttar Pradesh routes</h2>
        <p className="section-text">
          Choose a city, pilgrimage route, or weekend road trip. We plan cab timing, stops, hotel options, and local
          sightseeing around your schedule.
        </p>

        <ul className="popular-list">
          {destinations.slice(0, 6).map((destination) => (
            <li key={destination.title}>
              <div className="popular-card">
                <figure className="card-img">
                  <img src={`/assets/images/${destination.image}`} alt={destination.alt} loading="lazy" />
                </figure>

                <div className="card-content">
                  <Rating />
                  <p className="card-subtitle">
                    <a href={`/destinations/${destination.slug}`}>{destination.country}</a>
                  </p>
                  <h3 className="h3 card-title">
                    <a href={`/destinations/${destination.slug}`}>{destination.title}</a>
                  </h3>
                  <p className="card-text">{destination.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <a href="/destinations" className="btn btn-primary">
          View All Destinations
        </a>
      </div>
    </section>
  );
}

function PackagesPreview() {
  return (
    <section className="package" id="package">
      <div className="container">
        <p className="section-subtitle">Ready-to-customize trips</p>
        <h2 className="h2 section-title">Best selling UP travel packages</h2>
        <p className="section-text">
          Start with a popular Uttar Pradesh route, then let our team adjust cab type, hotel category, sightseeing,
          pickup city, and pace around your budget.
        </p>

        <ul className="package-list">
          {packages.map((item) => (
            <li key={item.title}>
              <div className="package-card">
                <figure className="card-banner">
                  <img src={`/assets/images/${item.image}`} alt={item.alt} loading="lazy" />
                </figure>

                <div className="card-content">
                  <h3 className="h3 card-title">{item.title}</h3>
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

        <a href="/packages" className="btn btn-primary">
          View All Packages
        </a>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="testimonials">
      <div className="container">
        <p className="section-subtitle">Why UP travellers choose us</p>
        <h2 className="h2 section-title">Local support from pickup to return</h2>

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
  );
}

function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <p className="section-subtitle">Route Gallery</p>
        <h2 className="h2 section-title">UP places we help you visit</h2>
        <p className="section-text">
          Explore original route visuals for Varanasi, Ayodhya, Prayagraj, Chitrakoot, Mirzapur, Lucknow, Kanpur, and
          Agra.
        </p>

        <ul className="gallery-list">
          {galleryImages.map((image) => (
            <li className="gallery-item" key={image}>
              <figure className="gallery-image">
                <img src={`/assets/images/${image}`} alt="Gallery image" />
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="cta" id="contact">
      <div className="container">
        <div className="cta-content">
          <p className="section-subtitle">Plan your UP route</p>
          <h2 className="h2 section-title">Need a cab or package from Varanasi?</h2>
          <p className="section-text">
            Tell us your route, dates, travellers, and budget. We will share a personalized Uttar Pradesh itinerary
            with cab options, inclusions, and clear pricing.
          </p>
        </div>

        <a href="/contact#lead-form" className="btn btn-secondary">
          Get My UP Quote
        </a>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <SiteShell>
      <main>
        <article>
          <Hero />
          <TourSearch />
          <TrustStrip />
          <PopularDestinations />
          <PackagesPreview />
          <Testimonials />
          <Gallery />
          <Cta />
        </article>
      </main>
    </SiteShell>
  );
}
