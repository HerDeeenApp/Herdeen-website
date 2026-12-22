"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";

const features = [
  { label: "AI Planner", href: "/features/ai-planner" },
  { label: "Tracker", href: "/features/tracker" },
  { label: "My Cycle", href: "/features/my-cycle" },
  { label: "Worship Tools", href: "/features/worship-tools" },
];

const links = [
  { label: "About us", href: "/about" },
  { label: "Articles", href: "/articles" },
  { label: "Donate", href: "/donate" },
];

// TODO: point at the App Store / Play Store (or a download section) once available.
const appHref = "/#get-the-app";

function isActive(pathname: string | null, href: string) {
  return !!pathname && (pathname === href || pathname.startsWith(`${href}/`));
}

/**
 * Reads the current path for active-link styles. Wrapped in Suspense so pages with
 * request-time params (e.g. /articles/[slug]) can still prerender the navbar.
 */
function WithPathname({ children }: { children: (pathname: string | null) => ReactNode }) {
  return (
    <Suspense fallback={children(null)}>
      <PathnameReader>{children}</PathnameReader>
    </Suspense>
  );
}

function PathnameReader({ children }: { children: (pathname: string | null) => ReactNode }) {
  return children(usePathname());
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className={`border-border bg-background sticky top-0 z-50 border-b transition-shadow duration-300 ${
        scrolled ? "shadow-[0_8px_24px_-12px_rgba(0,0,0,0.15)]" : ""
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 lg:h-[78px] lg:px-6"
      >
        <Link href="/" aria-label="HerDeen home" onClick={() => setMenuOpen(false)}>
          <Image
            src="/images/full-logo.svg"
            alt="HerDeen"
            width={147}
            height={33}
            priority
            className="h-7 w-auto lg:h-[33px]"
          />
        </Link>

        {/* Desktop */}
        <WithPathname>
          {(pathname) => (
            <div className="hidden items-center gap-8 lg:flex">
              <ul className="text-muted-foreground flex items-center gap-2 text-sm">
                <li>
                  <FeaturesDropdown pathname={pathname} />
                </li>
                {links.map((link) => {
                  const active = isActive(pathname, link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        data-active={active}
                        aria-current={active ? "page" : undefined}
                        className="comet-pill hover:text-foreground data-[active=true]:text-foreground block px-5 py-2"
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Link
                href={appHref}
                data-active="true"
                className="comet-pill text-primary px-5 py-2 text-sm font-semibold"
              >
                Get the App
              </Link>
            </div>
          )}
        </WithPathname>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="border-border grid size-10 place-items-center rounded-full border transition-colors duration-300 hover:bg-white lg:hidden"
        >
          <span className="relative block h-3 w-4">
            {[
              menuOpen ? "top-[5.25px] rotate-45" : "top-0",
              menuOpen ? "top-[5.25px] scale-x-0 opacity-0" : "top-[5.25px]",
              menuOpen ? "top-[5.25px] -rotate-45" : "top-[10.5px]",
            ].map((pos, i) => (
              <span
                key={i}
                className={`bg-primary absolute left-0 h-[1.5px] w-4 rounded-full transition-all duration-300 ease-out ${pos}`}
              />
            ))}
          </span>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        inert={!menuOpen}
        className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
          menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <WithPathname>
            {(pathname) => (
              <MobileMenu
                pathname={pathname}
                open={menuOpen}
                onNavigate={() => setMenuOpen(false)}
              />
            )}
          </WithPathname>
        </div>
      </div>
    </header>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m4 6 4 4 4-4" />
    </svg>
  );
}

function FeaturesDropdown({ pathname }: { pathname: string | null }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const lastPointer = useRef<string>("");
  const active = isActive(pathname, "/features");

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  // Mouse: open on hover. Touch / keyboard: toggle on tap or Enter.
  const onEnter = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const onLeave = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    closeTimer.current = setTimeout(() => setOpen(false), 150);
  };

  return (
    <div ref={ref} className="relative" onPointerEnter={onEnter} onPointerLeave={onLeave}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="features-menu"
        data-active={active}
        onPointerDown={(e) => (lastPointer.current = e.pointerType)}
        onClick={() => {
          if (lastPointer.current === "mouse") setOpen(true);
          else setOpen((o) => !o);
          lastPointer.current = "";
        }}
        className="comet-pill hover:text-foreground data-[active=true]:text-foreground flex items-center gap-1.5 px-5 py-2"
      >
        Features
        <Chevron open={open} />
      </button>

      <div
        className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-all duration-300 ease-out ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1.5 opacity-0"
        }`}
      >
        <ul
          id="features-menu"
          className="min-w-44 rounded-2xl bg-white p-2 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.18)] ring-1 ring-black/5"
        >
          {features.map((f, i) => {
            const itemActive = isActive(pathname, f.href);
            return (
              <li
                key={f.href}
                style={{ transitionDelay: open ? `${60 + i * 40}ms` : "0ms" }}
                className={`transition-all duration-300 ease-out ${
                  open ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
                }`}
              >
                <Link
                  href={f.href}
                  onClick={() => setOpen(false)}
                  aria-current={itemActive ? "page" : undefined}
                  className={`hover:bg-background hover:text-primary block rounded-xl px-3 py-2 text-sm whitespace-nowrap transition-colors ${
                    itemActive ? "text-primary" : "text-foreground/80"
                  }`}
                >
                  {f.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function MobileMenu({
  pathname,
  open,
  onNavigate,
}: {
  pathname: string | null;
  open: boolean;
  onNavigate: () => void;
}) {
  const [featuresOpen, setFeaturesOpen] = useState(isActive(pathname, "/features"));
  const items = [
    { label: "Features", href: "" },
    ...links,
    { label: "Get the App", href: appHref },
  ];

  return (
    <ul className="flex flex-col gap-1 px-5 pt-2 pb-6">
      {items.map((item, i) => {
        const style = {
          transitionDelay: open ? `${80 + i * 50}ms` : "0ms",
        };
        const anim = `transition-all duration-500 ease-out ${
          open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
        }`;

        if (item.label === "Features") {
          const active = isActive(pathname, "/features");
          return (
            <li key="features" style={style} className={anim}>
              <button
                type="button"
                aria-expanded={featuresOpen}
                aria-controls="mobile-features"
                onClick={() => setFeaturesOpen((o) => !o)}
                className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-base ${
                  active ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                Features
                <Chevron open={featuresOpen} />
              </button>
              <div
                id="mobile-features"
                inert={!featuresOpen}
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                  featuresOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <ul className="overflow-hidden pl-4">
                  {features.map((f) => {
                    const itemActive = isActive(pathname, f.href);
                    return (
                      <li key={f.href}>
                        <Link
                          href={f.href}
                          onClick={onNavigate}
                          aria-current={itemActive ? "page" : undefined}
                          className={`block rounded-xl px-4 py-2.5 text-sm ${
                            itemActive ? "text-primary" : "text-foreground/80"
                          }`}
                        >
                          {f.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </li>
          );
        }

        if (item.href === appHref) {
          return (
            <li key={item.href} style={style} className={`${anim} pt-3`}>
              <Link
                href={appHref}
                onClick={onNavigate}
                data-active="true"
                className="comet-pill text-primary block px-5 py-3 text-center text-sm font-semibold"
              >
                Get the App
              </Link>
            </li>
          );
        }

        const active = isActive(pathname, item.href);
        return (
          <li key={item.href} style={style} className={anim}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`block rounded-2xl px-4 py-3 text-base ${
                active ? "text-foreground bg-white" : "text-muted-foreground"
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
