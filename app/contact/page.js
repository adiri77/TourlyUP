import { EnquiryBand, Icon, LeadForm, PageHero, SiteShell } from "../site-components";

export const metadata = {
  title: "Contact Tourly UP - Get A Free Travel Quote",
  description: "Contact Tourly UP for Uttar Pradesh cab booking, pilgrimage packages, and custom travel planning from Varanasi.",
};

export default function ContactPage() {
  return (
    <SiteShell>
      <main>
        <PageHero
          eyebrow="Contact us"
          title="Get A Free Uttar Pradesh Travel Plan"
          text="Share your route, dates, travellers, and budget. Our advisor will suggest the best cab route and package options."
        />

        <section className="page-section" id="lead-form">
          <div className="container contact-layout">
            <div className="contact-panel">
              <p className="section-subtitle">Quick enquiry</p>
              <h2 className="h2 section-title">Tell Us Your Route</h2>
              <LeadForm />
              <p className="form-trust">No spam. Free consultation. Response within 24 hours.</p>
            </div>

            <div className="contact-info-panel">
              <h3>Direct contact</h3>
              <ul>
                <li>
                  <Icon name="call-outline" />
                  <a href="tel:+919026201633">+91 9026201633</a>
                </li>
                <li>
                  <Icon name="logo-whatsapp" />
                  <a href="https://wa.me/919026201633">Chat on WhatsApp</a>
                </li>
                <li>
                  <Icon name="mail-outline" />
                  <a href="mailto:info@tourlyup.com">info@tourlyup.com</a>
                </li>
                <li>
                  <Icon name="location-outline" />
                  <span>Varanasi, Uttar Pradesh, India</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <EnquiryBand title="Prefer a callback?" text="Send your phone number and route. We will call back with timing, cab type, and itinerary suggestions." />
      </main>
    </SiteShell>
  );
}
