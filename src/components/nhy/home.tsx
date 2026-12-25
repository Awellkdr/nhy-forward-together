import {
  ArrowUpRight,
  Coffee,
  UtensilsCrossed,
  Plane,
  Sparkles,
  HeartPulse,
  PackageOpen,
} from "lucide-react";
import { photos, sectors } from "@/lib/nhy/site";
import mark from "@/assets/nhy-logo-mark.asset.json";
import { SiteLink } from "./link";
const icons = [Coffee, UtensilsCrossed, Plane, Sparkles, HeartPulse, PackageOpen];
export function BusinessGrid({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`business-grid ${compact ? "compact" : ""}`}>
      {sectors.map((s, i) => {
        const Icon = icons[i] ?? Coffee;
        return (
          <SiteLink href={s.path} className={`business-card sector-${i}`} key={s.path}>
            <div className="business-visual">
              {s.image ? (
                <img
                  src={s.image}
                  alt={`Illustrative ${s.category.toLowerCase()} setting`}
                  loading="lazy"
                  width="720"
                  height="480"
                />
              ) : (
                <div className="sector-art">
                  <Icon size={76} strokeWidth={1} />
                  <div className="art-diagonal" />
                </div>
              )}
              <span className="sector-category">{s.category}</span>
              <span className="card-arrow">
                <ArrowUpRight size={22} />
              </span>
            </div>
            <div className="business-copy">
              <h3>{s.name}</h3>
              <p>{s.description}</p>
            </div>
          </SiteLink>
        );
      })}
    </div>
  );
}
export function Conversation() {
  return (
    <section className="conversation">
      <div className="container conversation-inner">
        <div>
          <span className="section-label">The next opportunity starts here</span>
          <h2>
            Let’s build
            <br />
            something together.
          </h2>
          <p>
            Whether you are an international brand exploring Ethiopia, an organization seeking a
            reliable service partner or a business looking to develop a new opportunity, we welcome
            the conversation.
          </p>
          <SiteLink href="/partnerships" className="button button-primary" arrow>
            Partner with NHY
          </SiteLink>
        </div>
        <img src={mark.url} alt="" aria-hidden="true" width="310" height="310" />
      </div>
    </section>
  );
}
export function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <span />
            Ethiopia · Built for growth
          </div>
          <h1>
            Global Brands.
            <br />
            Local Expertise.
            <br />
            Regional Ambition.
          </h1>
          <p>
            We connect international brands with local markets, build businesses that serve everyday
            needs, and create new opportunities across Ethiopia’s evolving consumer economy.
          </p>
          <div className="hero-actions">
            <SiteLink href="/businesses" className="button button-primary" arrow>
              Explore Our Businesses
            </SiteLink>
            <SiteLink href="/partnerships" className="text-link" arrow>
              Partner with NHY
            </SiteLink>
          </div>
        </div>
        <div className="hero-image">
          <img
            src={photos.city}
            alt="Illustrative Addis Ababa skyline at blue hour"
            fetchPriority="high"
            width="1792"
            height="1008"
          />
          <div className="hero-angle" />
          <div className="image-caption">
            <span>Addis Ababa, Ethiopia</span>
            <span>Our foundation. Our future.</span>
          </div>
        </div>
        <div className="hero-bottom">
          <span>
            A world of opportunity.
            <br />
            An Ethiopian perspective.
          </span>
          <a href="#our-story" className="scroll-link">
            Discover NHY <span>↓</span>
          </a>
        </div>
      </section>
      <section className="story-section container" id="our-story">
        <div>
          <span className="section-label">Who we are</span>
          <h2>
            A business built
            <br />
            around opportunity.
          </h2>
        </div>
        <div className="story-copy">
          <p className="lead">
            Rooted in Ethiopia, NHY brings together a diversified portfolio of businesses across
            hospitality, catering, travel retail, beauty, healthcare and consumer goods.
          </p>
          <p>
            We combine decades of operating experience with international partnerships and an
            understanding of the markets we serve. Our approach is simple: bring the right brands,
            capabilities and people together to create lasting value for customers and partners.
          </p>
          <SiteLink href="/about" className="text-link" arrow>
            Discover Our Story
          </SiteLink>
        </div>
      </section>
      <section className="glance-section">
        <div className="container">
          <div className="glance-heading">
            <span className="section-label">NHY at a glance</span>
            <span>A heritage of service. A portfolio of possibility.</span>
          </div>
          <div className="glance-grid">
            <div>
              <strong>
                1998<span>Since</span>
              </strong>
              <p>London Café’s hospitality heritage</p>
            </div>
            <div>
              <strong>11</strong>
              <p>London Café locations & partner-site cafés</p>
            </div>
            <div>
              <strong>
                1,000<span>+</span>
              </strong>
              <p>London Café hospitality employees</p>
            </div>
            <div>
              <strong>4</strong>
              <p>Airport retail shops at Bole International Airport</p>
            </div>
          </div>
        </div>
      </section>
      <section className="portfolio-section container">
        <div className="section-heading">
          <div>
            <span className="section-label">Our businesses</span>
            <h2>
              Connecting people.
              <br />
              Connecting markets.
            </h2>
          </div>
          <div>
            <p>
              Distinct businesses, brought together by a shared commitment to quality, service and
              lasting value.
            </p>
            <SiteLink href="/businesses" className="text-link" arrow>
              View All Businesses
            </SiteLink>
          </div>
        </div>
        <BusinessGrid />
      </section>
      <section className="brands-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">Our brands & partners</span>
              <h2>
                International partnerships.
                <br />
                Local execution.
              </h2>
            </div>
            <p>
              From market entry and retail operations to logistics and customer experience, we
              translate global standards into locally relevant results.
            </p>
          </div>
          <div className="brand-wordmarks" aria-label="Selected businesses and brand relationships">
            <span className="london-wordmark">
              London Café<small>Since 1998</small>
            </span>
            <span className="mac-wordmark">M·A·C</span>
            <span className="plaza-wordmark">
              Plaza Premium<small>Lounge</small>
            </span>
            <span className="pace-wordmark">
              pace<small>Restaurant</small>
            </span>
            <span className="patio-wordmark">
              PATIO<small>Bar & Lounge</small>
            </span>
          </div>
          <div className="brands-bottom">
            <span>Homegrown concepts. International relationships.</span>
            <SiteLink href="/brands" className="text-link" arrow>
              Discover Our Brands
            </SiteLink>
          </div>
        </div>
      </section>
      <section className="execution-section container">
        <div className="execution-image">
          <img
            src={photos.cafe}
            alt="Illustrative contemporary café interior"
            width="1536"
            height="1024"
            loading="lazy"
          />
          <span>Built around the people we serve.</span>
        </div>
        <div className="execution-copy">
          <span className="section-label">Our way of working</span>
          <h2>
            The right capabilities.
            <br />
            The right partner.
          </h2>
          <p>
            Our experience with international franchises and distribution partners gives us a strong
            foundation for developing brands in Ethiopia.
          </p>
          <div className="capability">
            <span>Local understanding</span>
            <p>Insight into the customers, communities and markets we serve.</p>
          </div>
          <div className="capability">
            <span>Operating experience</span>
            <p>Hospitality, retail and commercial expertise brought together.</p>
          </div>
          <div className="capability">
            <span>Long-term relationships</span>
            <p>Shared goals and a commitment to creating lasting value.</p>
          </div>
        </div>
      </section>
      <section className="growth-section">
        <div className="growth-photo">
          <img
            src={photos.airport}
            alt="Illustrative modern airport interior"
            loading="lazy"
            width="1536"
            height="1024"
          />
        </div>
        <div className="growth-copy">
          <span className="section-label">Investments & growth</span>
          <h2>
            Building for
            <br />
            the next chapter.
          </h2>
          <p>
            We are focused on strengthening our existing businesses, expanding our commercial
            capabilities and identifying opportunities that create long-term value.
          </p>
          <p>Ethiopia is our foundation; regional growth is our ambition.</p>
          <SiteLink href="/investments" className="button button-light" arrow>
            Explore Our Investment Approach
          </SiteLink>
        </div>
      </section>
      <Conversation />
      <div className="imagery-note container">
        Photography is AI-generated and illustrative. Company facts and brand relationships are
        subject to approval before publication.
      </div>
    </>
  );
}
