import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] items-center justify-center px-6 py-32 text-center">
      <div>
        <p className="text-sm font-medium text-mist">404</p>
        <h1 className="mt-4 text-[clamp(3.25rem,8vw,7rem)] font-medium leading-none tracking-tight">
          Page not found
        </h1>
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-mist md:text-base">
          The page you were looking for does not exist or has moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-12 items-center justify-center rounded-xl bg-brand px-6 text-sm font-medium text-paper"
        >
          Back home
        </Link>
      </div>
    </main>
  );
}
