import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/nhy/content-page";
import { pageHead } from "@/lib/nhy/site";
export const Route = createFileRoute("/businesses/travel-retail")({
  head: () => pageHead("/businesses/travel-retail"),
  component: Page,
});
function Page() {
  return <ContentPage path="/businesses/travel-retail" />;
}
