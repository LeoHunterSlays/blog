import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h1 className="font-serif text-4xl tracking-tight">Page not found</h1>
      <p className="mt-4 text-muted">That page is not on this site.</p>
      <p className="mt-6">
        <Link href="/" className="text-accent underline-offset-4 hover:underline">
          Back to writing
        </Link>
      </p>
    </div>
  );
}
