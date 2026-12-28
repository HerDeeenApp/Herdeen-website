import { SiteShell } from "@/components/layout/SiteShell";

export default function PagesLayout({ children }: LayoutProps<"/">) {
  return <SiteShell>{children}</SiteShell>;
}
