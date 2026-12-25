import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/nhy/content-page";
import { pageHead } from "@/lib/nhy/site";
export const Route = createFileRoute("/careers")({
  head: () => pageHead("/careers"),
  component: Page,
});
function Page() {
  return <ContentPage path="/careers" />;
}
