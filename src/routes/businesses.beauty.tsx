import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/nhy/content-page";
import { pageHead } from "@/lib/nhy/site";
export const Route = createFileRoute("/businesses/beauty")({
  head: () => pageHead("/businesses/beauty"),
  component: Page,
});
function Page() {
  return <ContentPage path="/businesses/beauty" />;
}
