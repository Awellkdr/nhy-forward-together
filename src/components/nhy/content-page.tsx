import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { pageCopy, photos, sectors, type ContentPath } from "@/lib/nhy/site";
import mark from "@/assets/nhy-group-vector-symbol.asset.json";
import { SiteLink } from "./link";
import { EnquiryForm } from "./enquiry-form";
import { BusinessGrid } from "./home";
function Inline({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/(\*\*.*?\*\*)/g)
        .map((part, i) =>
          part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part,
        )}
    </>
  );
}
function BodyCopy({ body, path }: { body: string; path: ContentPath }) {
  return (
    <>
      {body.split(/\n\n+/).map((paragraph, i) => {
        if (paragraph.startsWith("**CTA:")) {
          return (
            <div className="content-actions" key={i}>
              {paragraph.split("\n").map((line, j) => {
                const m = line.match(/\*\*CTA:\*\* (.*?) → (\S+)/);
                if (!m) return null;
                let href = m[2] ?? "/";
                if (path === "/businesses/catering" && href.includes("topic=catering"))
                  href = "/businesses/catering#enquiry";
                return (
                  <SiteLink key={j} href={href} className="text-link" arrow>
                    {m[1]}
                  </SiteLink>
                );
              })}
            </div>
          );
        }
        if (
          paragraph.startsWith("**Button:") ||
          paragraph.startsWith("**Confirmation:") ||
          paragraph.startsWith("**Form fields:") ||
          paragraph.startsWith("**Privacy acknowledgement:") ||
          paragraph.startsWith("**Success:") ||
          paragraph.startsWith("**Filters:") ||
          paragraph.startsWith("**Job card:") ||
          paragraph.startsWith("**Job detail")
        )
          return null;
        if (paragraph.startsWith("**Empty state:"))
          return (
            <div className="empty-state" key={i}>
              <h3>No current vacancies</h3>
              <p>{paragraph.replace("**Empty state:** ", "")}</p>
            </div>
          );
        const parts = paragraph.split("\n");
        return (
          <div key={i}>
            {parts.map((line, j) => {
              const match = line.match(/\[([^\]]+)\]/);
              const cleaned = line.replace(/\s*\[[^\]]+\]/g, "");
              const name = line.match(/^\*\*(.*?)\*\*/)?.[1] ?? "";
              const sector = name.includes("London Catering")
                ? "/businesses/catering"
                : name.includes("Duty Free") || name.includes("Plaza")
                  ? "/businesses/travel-retail"
                  : name.includes("Pharmacy") ||
                      name.includes("Medochemie") ||
                      name.includes("France Lait")
                    ? "/businesses/healthcare"
                    : name.includes("M·A·C") || name.includes("Fashion")
                      ? "/businesses/beauty"
                      : "/businesses/hospitality";
              return (
                <p key={j} className={line.startsWith("**") ? "defined-item" : ""}>
                  <Inline text={cleaned} />
                  {match && (
                    <SiteLink
                      href={sector}
                      className="inline-explore"
                      aria-label={`Explore ${name}`}
                      arrow
                    >
                      {match[1]}
                    </SiteLink>
                  )}
                </p>
              );
            })}
          </div>
        );
      })}
    </>
  );
}
export function ContentPage({
  path,
  initialTopic = "",
}: {
  path: ContentPath;
  initialTopic?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let disposed = false;
    let cleanup = () => {};
    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        const context = gsap.context(() => {
          gsap.from(".page-hero h1", { y: 18, duration: 0.7, ease: "power3.out" });
          gsap.utils.toArray<HTMLElement>(".content-section h2, .form-section h2").forEach((el) => {
            gsap.from(el, {
              y: 24,
              duration: 0.7,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 90%" },
            });
          });
        }, root);
        const refresh = () => {
          if (!disposed) ScrollTrigger.refresh();
        };
        void document.fonts.ready.then(refresh);
        cleanup = () => context.revert();
      },
    );
    return () => {
      disposed = true;
      cleanup();
    };
  }, [path]);
  const p = pageCopy[path];
  const isForm = path === "/contact" || path === "/partnerships" || path === "/businesses/catering";
  const photo = path.includes("hospitality")
    ? photos.cafe
    : path.includes("catering")
      ? photos.catering
      : path.includes("travel")
        ? photos.airport
        : path.includes("distribution")
          ? photos.distribution
          : path.includes("beauty")
            ? photos.beauty
            : path.includes("healthcare")
              ? photos.healthcare
              : photos.city;
  const formal = path === "/brands" || path === "/contact" || path === "/partnerships";
  const sectorIndex = sectors.findIndex((sector) => sector.path === path);
  const nextSector = sectorIndex >= 0 ? sectors[(sectorIndex + 1) % sectors.length] : undefined;
  const family = sectorIndex >= 0 ? "sector" : path.slice(1);
  const sectionStyle = (id: string, i: number) => {
    if (path === "/about") {
      if (id === "story") return "editorial-story";
      if (id === "purpose") return "tinted purpose-band";
      if (id === "what-guides-us") return "principles-band";
      if (id === "leadership") return "charcoal-band leadership-band";
      return "orange-band milestone-band";
    }
    if (path === "/brands") return `brand-tier ${i % 2 === 0 ? "" : "tinted"}`;
    if (path === "/investments") {
      if (id === "our-growth-priorities") return "priorities-band";
      if (id === "joint-ventures") return "tinted venture-band";
      if (id === "ethiopia-first-regional-ambition") return "orange-band ambition-band";
      return "charcoal-band approach-band";
    }
    if (path === "/partnerships") return i === 0 ? "principles-band" : "tinted";
    if (sectorIndex >= 0) return `sector-chapter ${i === 1 ? "charcoal-band" : i === 2 ? "tinted" : ""}`;
    return i % 2 === 1 ? "tinted" : "";
  };
  return (
    <div className={`nhy-inner editorial-inner page-${family} ${formal ? "inner-abstract" : "inner-photographic"}`} ref={root}>
      <section className={`page-hero container ${formal ? "abstract-hero" : ""}`}>
        <div>
          <div className="breadcrumb">
            <SiteLink href="/">NHY Group</SiteLink>
            <span>/</span>
            {path.startsWith("/businesses/") ? (
              <>
                <SiteLink href="/businesses">Our Businesses</SiteLink>
                <span>/</span>
              </>
            ) : null}
            <span>{p.eyebrow.toLowerCase()}</span>
          </div>
          <span className="section-label">{p.eyebrow}</span>
          <h1>{p.headline}</h1>
          <div className="page-intro">
            <BodyCopy body={p.intro} path={path} />
          </div>
          {path === "/careers" && (
            <a href="#vacancies" className="button button-primary">
              View Open Positions
              <ArrowUpRight size={18} />
            </a>
          )}
        </div>
        <div className="page-hero-visual">
          {formal ? (
            <img
              className="large-mark"
              src={mark.url}
              alt=""
              aria-hidden="true"
              width="350"
              height="350"
            />
          ) : (
            <img
              src={photo}
              alt="AI-generated illustrative setting, not actual NHY premises"
              width="1536"
              height="1024"
              fetchPriority="high"
            />
          )}
          <div className="page-angle" />
          {sectorIndex >= 0 && <span className="hero-sector-number" aria-hidden="true">{String(sectorIndex + 1).padStart(2, "0")}</span>}
        </div>
      </section>
      {p.sections.length > 2 && path !== "/businesses" && (
        <nav className="chapter-navigation container" aria-label="On this page">
          {p.sections.map((section, i) => (
            <a href={`#${section.id}`} key={section.id}><span>{String(i + 1).padStart(2, "0")}</span>{section.heading}<ArrowUpRight size={16} /></a>
          ))}
        </nav>
      )}
      {path === "/businesses" ? (
        <section className="container content-portfolio">
          <BusinessGrid />
          <div className="beyond">
            <h2>Beyond our operating businesses</h2>
            <p>
              We also pursue selected strategic investments and joint ventures that complement our
              capabilities and support long-term growth.
            </p>
            <SiteLink href="/investments#joint-ventures" className="text-link" arrow>
              Explore Strategic Investments
            </SiteLink>
          </div>
        </section>
      ) : (
        <div className={`content-sections ${path === "/brands" ? "brand-sections" : ""}`}>
          {p.sections.map((s, i) => (
            <section
              className={`content-section ${sectionStyle(s.id, i)}`}
              id={s.id}
              key={s.id}
            >
              <div className="container content-section-grid">
                <div className="content-section-title">
                  <span className="chapter-number">
                    {String(i + 1).padStart(2, "0")} / {p.eyebrow}
                  </span>
                  <h2>{s.heading}</h2>
                </div>
                <div className="content-body">
                  <BodyCopy body={s.body} path={path} />
                </div>
                {sectorIndex >= 0 && i === 1 && (
                  <div className="chapter-photo"><img src={photo} alt={`Illustrative ${p.eyebrow.toLowerCase()} setting`} loading="lazy" width="720" height="480" /></div>
                )}
              </div>
            </section>
          ))}
        </div>
      )}
      {path === "/careers" && (
        <section className="container vacancies-section" id="vacancies">
          <span className="section-label">Explore open positions</span>
          <h2>Your next opportunity.</h2>
          <div className="empty-state">
            <h3>No current vacancies</h3>
            <p>
              There are no vacancies listed at the moment. Please check back for future
              opportunities.
            </p>
          </div>
        </section>
      )}
      {isForm && (
        <section className="form-section container" id="enquiry">
          <aside>
            <span className="section-label">Connect with NHY</span>
            <h2>
              {path === "/contact"
                ? "The right conversation. The right team."
                : path === "/partnerships"
                  ? "Shared ambition. Lasting value."
                  : "An experience designed around you."}
            </h2>
            <p>
              {path === "/contact"
                ? "Business enquiries, service requirements or a new opportunity — we welcome the conversation."
                : "Our team will review your enquiry and connect you with the appropriate business or commercial contact."}
            </p>
            <div className="contact-details">
              <h3>Our head office</h3>
              <p>Addis Ababa, Ethiopia.</p>
              <span>
                Street address, telephone, email and office hours will be added after verification.
              </span>
            </div>
            {path != "/partnerships" && (
              <SiteLink href="/partnerships" className="text-link" arrow>
                Explore a partnership
              </SiteLink>
            )}
          </aside>
          <EnquiryForm
            kind={
              path === "/contact"
                ? "contact"
                : path === "/partnerships"
                  ? "partnership"
                  : "catering"
            }
            initialTopic={initialTopic}
          />
        </section>
      )}
      {nextSector && (
        <nav className="next-sector container" aria-label="Next business">
          <span className="section-label">Explore the next business</span>
          <SiteLink href={nextSector.path}><span>{nextSector.name}</span><ArrowUpRight size={44} /></SiteLink>
        </nav>
      )}
    </div>
  );
}
