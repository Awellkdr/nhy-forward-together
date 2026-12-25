import { createFileRoute } from "@tanstack/react-router";
import { utilityHead } from "@/lib/nhy/site";
import { SiteLink } from "@/components/nhy/link";
export const Route = createFileRoute("/news")({
  head: () =>
    utilityHead(
      "News & Insights",
      "Explore NHY Group announcements, business milestones and perspectives on the markets and industries we serve.",
    ),
  component: News,
});
function News() {
  return (
    <div className="container utility-page">
      <span className="section-label">News & Insights</span>
      <h1>The latest from NHY.</h1>
      <p className="lead">
        Discover updates from across our businesses, announcements about our partnerships and
        perspectives on the sectors and markets we serve.
      </p>
      <div className="empty-state">
        <span className="section-label">Stories to come</span>
        <h2>A new chapter is taking shape.</h2>
        <p>New stories and updates will appear here as they are published.</p>
        <SiteLink href="/businesses" className="text-link" arrow>
          Explore Our Businesses
        </SiteLink>
      </div>
    </div>
  );
}
