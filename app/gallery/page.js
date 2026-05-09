import { destinations, galleryImages } from "../site-data";
import { EnquiryBand, PageHero, SiteShell } from "../site-components";

export const metadata = {
  title: "UP Travel Gallery - Tourly UP",
  description: "View real route photos for Uttar Pradesh travel destinations including Varanasi, Ayodhya, Prayagraj, Lucknow, Mirzapur, and Agra.",
};

export default function GalleryPage() {
  return (
    <SiteShell>
      <main>
        <PageHero
          eyebrow="Route gallery"
          title="Real Photos From Places We Help You Visit"
          text="Browse route visuals for pilgrimage, heritage, nature, and city travel across Uttar Pradesh."
        />

        <section className="gallery page-section">
          <div className="container">
            <ul className="gallery-list">
              {galleryImages.map((image, index) => (
                <li className="gallery-item" key={image}>
                  <figure className="gallery-image">
                    <img src={`/assets/images/${image}`} alt={`${destinations[index]?.country || "Uttar Pradesh"} travel`} />
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <EnquiryBand title="Like one of these routes?" />
      </main>
    </SiteShell>
  );
}
