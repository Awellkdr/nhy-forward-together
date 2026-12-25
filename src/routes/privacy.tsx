import { createFileRoute } from "@tanstack/react-router";
import { utilityHead } from "@/lib/nhy/site";
import { SiteLink } from "@/components/nhy/link";
export const Route = createFileRoute("/privacy")({
  head: () =>
    utilityHead("Privacy Policy", "NHY privacy notice placeholder awaiting legal approval."),
  component: Privacy,
});
function Privacy() {
  return (
    <div className="container utility-page legal-page">
      <span className="section-label">Legal · Draft placeholder</span>
      <h1>Privacy Policy</h1>
      <p className="lead">
        Our approved privacy notice will appear here before the website’s public launch.
      </p>
      <div className="empty-state">
        <h2>Awaiting legal approval.</h2>
        <p>
          This is a placeholder, not an approved privacy policy. The legal entity, data handling,
          retention, service providers, visitor analytics and contact details need to be confirmed.
        </p>
        <p>Forms are for preview testing only. Please do not submit sensitive information.</p>
        <SiteLink href="/" className="text-link" arrow>
          Back to Home
        </SiteLink>
      </div>
    </div>
  );
}
