import { blogPosts } from "../site-data";
import { EnquiryBand, PageHero, SiteShell } from "../site-components";

export const metadata = {
  title: "UP Travel Guides - Tourly UP",
  description: "Read Uttar Pradesh travel guides for Varanasi, Ayodhya, Prayagraj, Chitrakoot, Mirzapur, Lucknow, Kanpur, and Agra routes.",
};

export default function BlogPage() {
  return (
    <SiteShell>
      <main>
        <PageHero
          eyebrow="Travel guides"
          title="Useful Route Guides For Uttar Pradesh Trips"
          text="SEO-friendly travel guides help visitors plan better and give your site more chances to receive organic leads."
        />

        <section className="page-section">
          <div className="container">
            <ul className="info-grid blog-grid">
              {blogPosts.map((post) => (
                <li className="info-card" key={post.slug}>
                  <p className="card-subtitle">Travel guide</p>
                  <h2>{post.title}</h2>
                  <p>{post.excerpt}</p>
                  <a href="/contact#lead-form">Ask for this route</a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <EnquiryBand title="Want us to plan the route from a guide?" />
      </main>
    </SiteShell>
  );
}
