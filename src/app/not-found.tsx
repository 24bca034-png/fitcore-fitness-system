import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-[var(--color-primary)]">
        404 Error
      </p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-[var(--color-text)]">
        Page Not Found
      </h1>
      <p className="mt-4 text-base text-[var(--color-text-muted)]">
        The studio page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-[var(--radius-md)] bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--color-primary-hover)]"
      >
        Back to Homepage
      </Link>
    </div>
  );
}
