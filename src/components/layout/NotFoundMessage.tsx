import Link from "next/link";

export function NotFoundMessage() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-foreground text-[2rem] font-semibold tracking-tight lg:text-5xl">
        Page not found
      </h1>
      <Link href="/" className="text-primary text-base font-semibold">
        Back to home
      </Link>
    </section>
  );
}
