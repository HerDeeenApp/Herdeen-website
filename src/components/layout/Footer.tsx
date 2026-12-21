import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-border text-muted-foreground border-t px-6 py-8 text-center text-sm">
      <ul className="mb-4 flex justify-center gap-6">
        {site.socials.map((s) => (
          <li key={s.label}>
            <a
              href={s.href}
              target="_blank"
              rel="me noopener noreferrer"
              className="hover:text-primary"
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
      <p>Footer placeholder · {site.name}</p>
    </footer>
  );
}
