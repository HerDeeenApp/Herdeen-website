import Image from "next/image";
import Link from "next/link";

export function Navbar() {
  return (
    <header className="border-border border-b">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
      >
        <Link href="/" aria-label="HerDeen home">
          <Image src="/images/full-logo.svg" alt="HerDeen" width={147} height={33} priority />
        </Link>
        <ul className="flex gap-6 text-sm">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/about">About</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
