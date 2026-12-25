import { createFileRoute } from "@tanstack/react-router";
import { utilityHead } from "@/lib/nhy/site";
import { SiteLink } from "@/components/nhy/link";
export const Route = createFileRoute("/terms")({
  head: () => utilityHead("Terms of Use", "NHY terms of use placeholder awaiting legal approval."),
  component: Terms,
});
function Terms() {
  return (
    <div className="container utility-page legal-page">
      <span className="section-label">Legal · Draft placeholder</span>
      <h1>Terms of Use</h1>
      <p className="lead">
        Approved terms of use will appear here before the website’s public launch.
      </p>
      <div className="empty-state">
        <h2>Awaiting legal approval.</h2>
        <p>
          This is a placeholder, not approved terms. Site ownership, third-party trademarks,
          acceptable use, external links and applicable law require review.
        </p>
        <SiteLink href="/" className="text-link" arrow>
          Back to Home
        </SiteLink>
      </div>
    </div>
  );
}
