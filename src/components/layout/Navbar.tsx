import Link from "next/link";

export function Navbar() {
  return (
    <header className="border-border border-b">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-primary text-xl font-bold">
          HerDeen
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
