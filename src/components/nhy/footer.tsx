import mark from "@/assets/nhy-logo-mark.asset.json";
import { SiteLink } from "./link";
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src={mark.url} alt="NHY" width="65" height="65" />
          <h2>NHY Group</h2>
          <p>
            Global Brands. Local Expertise.
            <br />
            Regional Ambition.
          </p>
          <p className="footer-description">
            A diversified Ethiopian business group connecting international brands, local expertise
            and commercial opportunity.
          </p>
          <span>Addis Ababa, Ethiopia</span>
        </div>
        <div>
          <h3>Explore</h3>
          {[
            ["About NHY", "/about"],
            ["Our Businesses", "/businesses"],
            ["Our Brands", "/brands"],
            ["Investments", "/investments"],
            ["News & Insights", "/news"],
          ].map(([name, path]) => (
            <SiteLink key={path} href={path ?? "/"}>
              {name}
            </SiteLink>
          ))}
        </div>
        <div>
          <h3>Connect</h3>
          {[
            ["Partner with NHY", "/partnerships"],
            ["Careers", "/careers"],
            ["Contact", "/contact"],
          ].map(([name, path]) => (
            <SiteLink key={path} href={path ?? "/"}>
              {name}
            </SiteLink>
          ))}
        </div>
        <div>
          <h3>Our businesses</h3>
          {[
            ["Hospitality & Dining", "hospitality"],
            ["Catering", "catering"],
            ["Travel Retail", "travel-retail"],
            ["Beauty & Lifestyle", "beauty"],
            ["Healthcare", "healthcare"],
            ["Distribution", "distribution"],
          ].map(([name, slug]) => (
            <SiteLink key={slug} href={"/businesses/" + slug}>
              {name}
            </SiteLink>
          ))}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} NHY Group. Legal entity name pending approval.</span>
        <div>
          <SiteLink href="/privacy">Privacy Policy</SiteLink>
          <SiteLink href="/terms">Terms of Use</SiteLink>
          <span>Built for what’s next.</span>
        </div>
      </div>
    </footer>
  );
}
