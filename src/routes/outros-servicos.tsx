import { createFileRoute, redirect } from "@tanstack/react-router";

// Page removed at the agency's request; old links go to the home page.
export const Route = createFileRoute("/outros-servicos")({
  beforeLoad: () => {
    throw redirect({ to: "/", statusCode: 301 });
  },
});
