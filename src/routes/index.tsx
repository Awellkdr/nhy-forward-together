import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/components/nhy/home";
import { pageHead } from "@/lib/nhy/site";
export const Route = createFileRoute("/")({ head: () => pageHead("/"), component: Home });
