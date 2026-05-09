import TourlyInteractions from "./tourly-interactions";
import { navLinks, socialLinks } from "./site-data";

export function Icon({ name }) {
  return <ion-icon name={name}></ion-icon>;
}

export function Rating() {
  return (
    <div className="card-rating">
      {Array.from({ length: 5 }).map((_, index) => (
        <Icon name="star" key={index} />
      ))}
    </div>
  );
}

export function Header() {
  return (
    <header className="header" data-header>
      <div className="overlay" data-overlay></div>

      <div className="header-top">
        <div className="container">
          <a href="tel:+919026201633" className="helpline-box">
            <div className="icon-box">
              <Icon name="call-outline" />
            </div>
            <div className="wrapper">
              <p className="helpline-title">For Further Inquires :</p>
              <p className="helpline-number">+91 9026201633</p>
            </div>
          </a>

          <a href="/" className="logo">
            <img src="/assets/images/logo.svg" alt="Tourly logo" />
          </a>

          <div className="header-btn-group">
            <button className="search-btn" aria-label="Search">
              <Icon name="search" />
            </button>
            <button className="nav-open-btn" aria-label="Open Menu" data-nav-open-btn>
              <Icon name="menu-outline" />
            </button>
          </div>
        </div>
      </div>

      <div className="header-bottom">
        <div className="container">
          <a href="/" className="desktop-logo" aria-label="Tourly home">
            <img src="/assets/images/logo.svg" alt="Tourly logo" />
          </a>

          <ul className="social-list">
            {socialLinks.map((name) => (
              <li key={name}>
                <a href="#" className="social-link">
                  <Icon name={name} />
                </a>
              </li>
            ))}
          </ul>

          <nav className="navbar" data-navbar>
            <div className="navbar-top">
              <a href="/" className="logo">
                <img src="/assets/images/logo-blue.svg" alt="Tourly logo" />
              </a>
              <button className="nav-close-btn" aria-label="Close Menu" data-nav-close-btn>
                <Icon name="close-outline" />
              </button>
            </div>

            <ul className="navbar-list">
              {navLinks.map(([href, label]) => (
                <li key={`${href}-${label}`}>
                  <a href={href} className="navbar-link" data-nav-link>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a href="/contact#lead-form" className="btn btn-primary">
            Get Free Quote
          </a>
        </div>
      </div>
    </header>
  );
}

export function PackageMeta({ duration, location }) {
  return (
    <ul className="card-meta-list">
      {[
        ["time", duration],
        ["people", "pax: 10"],
        ["location", location],
      ].map(([icon, text]) => (
        <li className="card-meta-item" key={icon}>
          <div className="meta-box">
            <Icon name={icon} />
            <p className="text">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function LeadForm({ compact = false }) {
  return (
    <form action="" className={compact ? "lead-form compact-form" : "lead-form"}>
      <input type="text" name="lead-destination" placeholder="City or route" aria-label="City or route" required />
      <input type="date" name="lead-date" aria-label="Preferred travel date" required />
      <input type="number" name="lead-budget" placeholder="Budget / person" aria-label="Budget per person" required />
      <input type="tel" name="lead-phone" placeholder="WhatsApp number" aria-label="Phone or WhatsApp number" required />
      <button type="submit" className="btn btn-primary">
        Get My UP Trip Plan
      </button>
    </form>
  );
}

export function PageHero({ eyebrow, title, text, image = "up-hero-varanasi.jpg" }) {
  return (
    <section className="page-hero" style={{ "--page-hero-image": `url("/assets/images/${image}")` }}>
      <div className="container">
        <p className="section-subtitle">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{text}</p>
        <a href="/contact#lead-form" className="btn btn-primary">
          Get Free Quote
        </a>
      </div>
    </section>
  );
}

export function EnquiryBand({ title = "Need a custom Uttar Pradesh route?", text }) {
  return (
    <section className="enquiry-band" id="lead-form">
      <div className="container">
        <div>
          <p className="section-subtitle">Free route plan</p>
          <h2 className="h2 section-title">{title}</h2>
          <p className="section-text">
            {text || "Share your starting city, travel date, number of travellers, and budget. We will suggest a practical route with clear cab options."}
          </p>
        </div>
        <div className="lead-panel">
          <LeadForm compact />
          <p className="form-trust">No spam. Free consultation. Response within 24 hours.</p>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-brand">
            <a href="/" className="logo">
              <img src="/assets/images/logo.svg" alt="Tourly logo" />
            </a>
            <p className="footer-text">
              Tourly helps travellers plan Uttar Pradesh cab tours, pilgrimage routes, hotel options, and local
              sightseeing from Varanasi to Ayodhya, Chitrakoot, Prayagraj, Mirzapur, Lucknow, Kanpur, and Agra.
            </p>
          </div>

          <div className="footer-contact">
            <h4 className="contact-title">Contact Us</h4>
            <p className="contact-text">Share your UP route and travel date.</p>

            <ul>
              <li className="contact-item">
                <Icon name="call-outline" />
                <a href="tel:+919026201633" className="contact-link">
                  +91 9026201633
                </a>
              </li>
              <li className="contact-item">
                <Icon name="mail-outline" />
                <a href="mailto:info@tourlyup.com" className="contact-link">
                  info@tourlyup.com
                </a>
              </li>
              <li className="contact-item">
                <Icon name="location-outline" />
                <address>Varanasi, Uttar Pradesh, India</address>
              </li>
            </ul>
          </div>

          <div className="footer-form">
            <p className="form-text">Explore more lead pages.</p>
            <ul className="footer-page-links">
              {[
                ["/gallery", "Gallery"],
                ["/reviews", "Reviews"],
                ["/blog", "Travel Guides"],
                ["/cab-booking", "Cab Booking"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p className="copyright">
            &copy; 2026 <a href="/">Tourly UP</a>. All rights reserved
          </p>
          <ul className="footer-bottom-list">
            {["Privacy Policy", "Term & Condition", "FAQ"].map((item) => (
              <li key={item}>
                <a href="#" className="footer-bottom-link">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

export function SiteShell({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
      <a href="#top" className="go-top" data-go-top>
        <Icon name="chevron-up-outline" />
      </a>
      <a href="https://wa.me/919026201633" className="floating-contact" aria-label="Chat on WhatsApp">
        <Icon name="logo-whatsapp" />
        <span>Chat</span>
      </a>
      <TourlyInteractions />
    </>
  );
}
