import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/nhy/content-page";
import { pageHead } from "@/lib/nhy/site";
export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { topic?: string; type?: string } => ({
    ...(typeof search["topic"] === "string" ? { topic: search["topic"] } : {}),
    ...(typeof search["type"] === "string" ? { type: search["type"] } : {}),
  }),
  head: () => pageHead("/contact"),
  component: Page,
});
function Page() {
  const search = Route.useSearch();
  return <ContentPage path="/contact" initialTopic={search.topic ?? search.type ?? ""} />;
}
