import { createFileRoute } from "@tanstack/react-router";
import { NotFoundComponent } from "./__root";

// Prerendered to 404.html for GitHub Pages, which serves that file for any missing path.
// Not linked from the site. A route is used because the prerenderer rejects non-200 responses.
export const Route = createFileRoute("/404")({
  component: NotFoundComponent,
});
