import pages from "./pages.json";
import city from "@/assets/nhy-city.asset.json";
import cafe from "@/assets/nhy-cafe.asset.json";
import airport from "@/assets/nhy-airport.asset.json";
import beauty from "@/assets/nhy-beauty.asset.json";
import healthcare from "@/assets/nhy-healthcare.asset.json";
import catering from "@/assets/nhy-catering.asset.json";
import distribution from "@/assets/nhy-distribution.asset.json";
export type ContentPath = keyof typeof pages;
export type SitePath = ContentPath | "/news" | "/privacy" | "/terms";
export const pageCopy = pages;
export const photos = {
  city: city.url,
  cafe: cafe.url,
  airport: airport.url,
  beauty: beauty.url,
  healthcare: healthcare.url,
  catering: catering.url,
  distribution: distribution.url,
};
export const sectors = [
  {
    path: "/businesses/hospitality",
    name: "Hospitality & Dining",
    short: "Spaces for everyday moments.",
    description:
      "Creating welcoming spaces and memorable dining experiences through London Café and its signature concepts.",
    image: cafe.url,
    category: "Hospitality",
  },
  {
    path: "/businesses/catering",
    name: "Catering & Institutional Services",
    short: "Service for every occasion.",
    description:
      "Delivering professional food and beverage services for organizations, conferences and special occasions.",
    image: catering.url,
    category: "Catering",
  },
  {
    path: "/businesses/travel-retail",
    name: "Travel Retail & Aviation",
    short: "An exceptional part of the journey.",
    description: "Serving international travelers through airport retail and hospitality.",
    image: airport.url,
    category: "Travel retail",
  },
  {
    path: "/businesses/beauty",
    name: "Beauty & Lifestyle",
    short: "Global beauty, closer to home.",
    description:
      "Connecting consumers with international beauty brands and distinctive retail experiences.",
    image: beauty.url,
    category: "Beauty",
  },
  {
    path: "/businesses/healthcare",
    name: "Healthcare & Pharmaceuticals",
    short: "Responsible partnerships. Better access.",
    description:
      "Supporting access to quality pharmaceutical and consumer healthcare products through sourcing and distribution.",
    image: healthcare.url,
    category: "Healthcare",
  },
  {
    path: "/businesses/distribution",
    name: "Consumer Goods & Distribution",
    short: "Local knowledge. Global connections.",
    description:
      "Connecting international suppliers with Ethiopian markets through established import and commercial capabilities.",
    image: distribution.url,
    category: "Distribution",
  },
] as const;
export function pageHead(path: ContentPath) {
  const p = pages[path];
  return {
    meta: [
      { title: p.title },
      { name: "description", content: p.description },
      { property: "og:title", content: p.title },
      { property: "og:description", content: p.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
export function utilityHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | NHY Group` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | NHY Group` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
export function normalizeLink(href: string): {
  to: SitePath;
  hash?: string;
  search?: { topic?: string; type?: string };
} {
  const normalized = href.replace("/investments/joint-ventures", "/investments#joint-ventures");
  const [beforeHash, hash] = normalized.split("#");
  const [pathname, query] = (beforeHash ?? "/").split("?");
  const params = new URLSearchParams(query);
  const topic = params.get("topic");
  const type = params.get("type");
  return {
    to: (pathname || "/") as SitePath,
    ...(hash ? { hash } : {}),
    ...(topic || type
      ? { search: { ...(topic ? { topic } : {}), ...(type ? { type } : {}) } }
      : {}),
  };
}
