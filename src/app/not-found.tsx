import { NotFoundMessage } from "@/components/layout/NotFoundMessage";
import { SiteShell } from "@/components/layout/SiteShell";

// For unknown URLs and checkout pages, which have no Navbar or Footer of their own.
export default function NotFound() {
  return (
    <SiteShell>
      <NotFoundMessage />
    </SiteShell>
  );
}
