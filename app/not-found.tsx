import Link from "next/link";

export default function NotFound() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="text-meta">The page you&rsquo;re looking for doesn&rsquo;t exist.</p>
      <Link href="/" className="underline">
        Back home
      </Link>
    </div>
  );
}
