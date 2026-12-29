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
import mark from "@/assets/nhy-group-vector-symbol.asset.json";
import film from "@/assets/nhy-temporary-film.asset.json";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, Play, Pause, Plus, Minus } from "lucide-react";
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

const brandCards = [
  { name: "London Café", tag: "Hospitality · Since 1998", image: photos.cafe },
  { name: "M·A·C", tag: "Beauty & lifestyle", image: photos.beauty },
  { name: "Plaza Premium Lounge", tag: "Travel & hospitality", image: photos.airport },
  { name: "pace Restaurant", tag: "Hospitality & dining", image: photos.catering },
  { name: "PATIO Bar & Lounge", tag: "Hospitality & dining", image: photos.cafe },
];
function CurvedCarousel() {
  const [active, setActive] = useState(0);
  const start = useRef(0);
  const move = (step: number) =>
    setActive((n) => (n + step + brandCards.length) % brandCards.length);
  return (
    <section className="nhy-brand-stage" aria-label="Our brands and partners">
      <div className="container section-heading">
        <div>
          <span className="section-label">Our brands & partners</span>
          <h2>
            International partnerships.
            <br />
            Local execution.
          </h2>
        </div>
        <p>
          From market entry and retail operations to logistics and customer experience, we translate
          global standards into locally relevant results.
        </p>
      </div>
      <div
        className="arc-carousel"
        aria-roledescription="carousel"
        onPointerDown={(e) => {
          start.current = e.clientX;
        }}
        onPointerUp={(e) => {
          const delta = e.clientX - start.current;
          if (Math.abs(delta) > 60) move(delta > 0 ? -1 : 1);
        }}
      >
        {brandCards.map((b, i) => {
          const offset = ((i - active + 7) % 5) - 2;
          return (
            <article
              key={b.name}
              className="arc-card"
              data-active={offset === 0}
              style={{ "--arc-offset": offset } as CSSProperties}
              aria-label={b.name}
            >
              <img
                src={b.image}
                alt={`Illustrative ${b.tag.split(" ·")[0]?.toLowerCase()} setting`}
                loading="lazy"
                width="720"
                height="480"
              />
              <div>
                <span>{b.tag}</span>
                <h3>{b.name}</h3>
                <SiteLink href="/brands">
                  <span className="sr-only">Discover {b.name}</span>
                  <ArrowUpRight size={25} />
                </SiteLink>
              </div>
            </article>
          );
        })}
      </div>
      <div className="container arc-controls">
        <div>
          <button onClick={() => move(-1)} aria-label="Previous brand">
            <ArrowLeft size={20} />
          </button>
          <button onClick={() => move(1)} aria-label="Next brand">
            <ArrowRight size={20} />
          </button>
        </div>
        <span className="arc-status" aria-live="polite">
          {brandCards[active]?.name} <small>{String(active + 1).padStart(2, "0")} / 05</small>
        </span>
        <SiteLink href="/brands" className="text-link" arrow>
          Discover Our Brands
        </SiteLink>
      </div>
      <div className="container brands-bottom">
        <span>Homegrown concepts. International relationships.</span>
        <div className="arc-progress" aria-hidden="true">
          <span style={{ transform: `translateX(${active * 100}%)` }} />
        </div>
      </div>
    </section>
  );
}
function BusinessPanels() {
  const [active, setActive] = useState(0);
  return (
    <div className="business-panels">
      {sectors.map((s, i) => (
        <article
          className="business-panel"
          data-open={active === i}
          key={s.path}
          onPointerMove={(e) => {
            if (e.pointerType === "mouse") setActive(i);
          }}
        >
          <button
            className="panel-trigger"
            aria-expanded={active === i}
            aria-controls={`business-panel-${i}`}
            onClick={() => setActive(i)}
            onFocus={() => setActive(i)}
          >
            <span className="panel-number">0{i + 1}</span>
            <span>{s.category}</span>
            {active === i ? <Minus size={20} /> : <Plus size={20} />}
          </button>
          <div className="panel-reveal" inert={active !== i} aria-hidden={active !== i}>
            <div id={`business-panel-${i}`} className="panel-content">
              <img
                src={s.image}
                alt={`Illustrative ${s.category.toLowerCase()} setting`}
                width="720"
                height="480"
                loading="lazy"
              />
              <div>
                <h3>{s.name}</h3>
                <p>{s.description}</p>
                <SiteLink href={s.path} className="text-link" arrow>
                  Explore {s.category}
                </SiteLink>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
const workingPhotos = [
  { image: photos.cafe, label: "Illustrative contemporary café interior" },
  { image: photos.catering, label: "Illustrative banquet setting" },
  { image: photos.beauty, label: "Illustrative beauty retail detail" },
];
function WorkingPhotoDeck() {
  const [active, setActive] = useState(0);
  const [drag, setDrag] = useState({ x: 0, y: 0, moving: false });
  const origin = useRef<{ x: number; y: number; id: number } | null>(null);
  const cycle = () => setActive((n) => (n + 1) % workingPhotos.length);
  return (
    <div className="execution-image photo-stack" aria-label="Our way of working photo deck">
      <div className="deck-cards">
        {workingPhotos.map((photo, i) => {
          const position = (i - active + workingPhotos.length) % workingPhotos.length;
          const top = position === 0;
          return (
            <div
              key={photo.label}
              className="deck-card"
              data-top={top}
              data-dragging={top && drag.moving}
              style={
                {
                  "--deck-position": position,
                  "--drag-x": `${top ? drag.x : 0}px`,
                  "--drag-y": `${top ? drag.y : 0}px`,
                  zIndex: 3 - position,
                } as CSSProperties
              }
              onPointerDown={(e) => {
                if (!top || e.button !== 0) return;
                origin.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
                e.currentTarget.setPointerCapture(e.pointerId);
                setDrag({ x: 0, y: 0, moving: true });
              }}
              onPointerMove={(e) => {
                const start = origin.current;
                if (!top || !start || start.id !== e.pointerId) return;
                setDrag({ x: e.clientX - start.x, y: e.clientY - start.y, moving: true });
              }}
              onPointerUp={(e) => {
                const start = origin.current;
                if (!top || !start) return;
                if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 90) cycle();
                origin.current = null;
                setDrag({ x: 0, y: 0, moving: false });
              }}
              onPointerCancel={() => {
                origin.current = null;
                setDrag({ x: 0, y: 0, moving: false });
              }}
              onLostPointerCapture={() => {
                origin.current = null;
                setDrag({ x: 0, y: 0, moving: false });
              }}
            >
              <img
                src={photo.image}
                alt={photo.label}
                width="720"
                height="480"
                loading="lazy"
                draggable={false}
              />
            </div>
          );
        })}
      </div>
      <div className="deck-controls">
        <span>Drag a photo to explore</span>
        <button type="button" onClick={cycle} aria-label="Next working photo">
          <ArrowRight size={20} />
        </button>
      </div>
      <span className="deck-status" aria-live="polite">
        {workingPhotos[active]?.label} · {active + 1} / 3
      </span>
      <span>Built around the people we serve.</span>
    </div>
  );
}
function TemporaryFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) element.pause();
      },
      { threshold: 0.1 },
    );
    observer.observe(element);
    const pause = () => {
      if (document.hidden) element.pause();
    };
    document.addEventListener("visibilitychange", pause);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", pause);
      element.pause();
    };
  }, []);
  return (
    <section className="nhy-film" aria-label="NHY temporary video showcase">
      <video
        ref={ref}
        poster={photos.city}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      >
        <source src={film.url} type="video/mp4" />
      </video>
      <div className="film-shade" />
      <img
        className="film-symbol"
        src={mark.url}
        alt=""
        aria-hidden="true"
        width="365"
        height="428"
      />
      <div className="film-caption">
        <span>Addis Ababa, Ethiopia</span>
        <span>Our foundation. Our future.</span>
      </div>
      <div className="film-control">
        <span>
          {failed
            ? "Video unavailable · illustrative preview"
            : "Temporary film · illustrative imagery"}
        </span>
        <button
          disabled={failed}
          aria-label={playing ? "Pause showcase video" : "Play showcase video"}
          onClick={() => {
            const v = ref.current;
            if (v) {
              if (playing) v.pause();
              else void v.play().catch(() => setFailed(true));
            }
          }}
        >
          {playing ? <Pause size={20} /> : <Play size={20} />} {playing ? "Pause" : "Play film"}
        </button>
      </div>
    </section>
  );
}
export function Home() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    async function setup() {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]);
      if (disposed || !root.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = window.matchMedia("(pointer: fine)").matches
        ? new Lenis({ smoothWheel: true, lerp: 0.12, anchors: true })
        : null;
      const tick = (time: number) => lenis?.raf(time * 1000);
      if (lenis) {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tick);
      }
      const context = gsap.context(() => {
        gsap.from(".nhy-opening h1 span", {
          y: 12,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
        });
        gsap.to(".film-symbol", {
          rotation: 12,
          yPercent: -12,
          ease: "none",
          scrollTrigger: { trigger: ".nhy-film", start: "top bottom", end: "bottom top", scrub: 1 },
        });
        gsap.utils
          .toArray<HTMLElement>(
            ".story-section h2, .section-heading h2, .execution-copy h2, .growth-copy h2, .glance-heading",
          )
          .forEach((el) =>
            gsap.from(el, {
              y: 32,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 90%" },
            }),
          );
        gsap.from(".story-copy", {
          opacity: 0.8,
          scrollTrigger: {
            trigger: ".story-section",
            start: "top 80%",
            end: "center center",
            scrub: true,
          },
        });
        gsap.from(".deck-cards", {
          y: 55,
          scrollTrigger: {
            trigger: ".photo-stack",
            start: "top 85%",
            end: "center center",
            scrub: 1,
          },
        });
      }, root);
      const refresh = () => {
        if (!disposed) ScrollTrigger.refresh();
      };
      void document.fonts.ready.then(refresh);
      cleanup = () => {
        context.revert();
        gsap.ticker.remove(tick);
        lenis?.destroy();
      };
    }
    void setup();
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);
  return (
    <div className="nhy-home" ref={root}>
      <section className="nhy-opening container">
        <div className="opening-top">
          <span>Ethiopia · Built for growth</span>
          <a href="#our-story">Discover NHY ↓</a>
        </div>
        <h1>
          <span>Global Brands.</span>
          <span>Local Expertise.</span>
          <span className="opening-accent">Regional Ambition.</span>
        </h1>
        <div className="opening-bottom">
          <p>
            We connect international brands with local markets, build businesses that serve everyday
            needs, and create new opportunities across Ethiopia’s evolving consumer economy.
          </p>
          <div>
            <SiteLink href="/businesses" className="button button-primary" arrow>
              Explore Our Businesses
            </SiteLink>
            <SiteLink href="/partnerships" className="text-link" arrow>
              Partner with NHY
            </SiteLink>
          </div>
        </div>
      </section>
      <TemporaryFilm />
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
      <CurvedCarousel />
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
        <BusinessPanels />
      </section>
      <section className="execution-section container">
        <WorkingPhotoDeck />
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
      <div className="imagery-note container">
        Photography and the temporary film are AI-generated illustrative stand-ins. Company facts
        and brand relationships are subject to approval before publication.
      </div>
    </div>
  );
}
