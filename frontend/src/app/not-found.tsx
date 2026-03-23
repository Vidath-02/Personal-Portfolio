import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-dark">
      <div className="text-center space-y-6">
        <h1 className="text-8xl font-bold font-heading text-primary text-glow">
          404
        </h1>
        <p className="text-lg text-slate-400">
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-primary text-navy font-semibold hover:bg-primary-dark transition-all shadow-lg shadow-primary/25"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
