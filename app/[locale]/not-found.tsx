import { Link } from "@/i18n/navigation";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-start justify-center gap-6 px-5 py-16 md:px-10">
      <p className="text-xs font-medium tracking-[0.08em] uppercase">404</p>
      <h1 className="text-4xl font-medium uppercase md:text-6xl">
        Page not found
      </h1>
      <Link
        href="/"
        className="text-xs font-medium tracking-[0.08em] uppercase underline"
      >
        Back to home
      </Link>
    </main>
  );
}
