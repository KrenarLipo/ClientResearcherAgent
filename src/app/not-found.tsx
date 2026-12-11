import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-ink text-paper">
      <div className="container-x pt-24">
        <p className="eyebrow text-copper-light">404</p>
        <h1 className="mt-5 font-serif text-6xl">This page doesn&apos;t exist.</h1>
        <Link href="/" className="btn-primary mt-10">
          Back to home
        </Link>
      </div>
    </section>
  );
}
