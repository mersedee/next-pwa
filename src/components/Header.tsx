import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/70 backdrop-blur">
      <div className="container-snap flex items-center justify-between py-4">
        <Link href="/" className="group flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-brand-600 grid place-items-center text-white">JP</div>
          <div>
            <div className="text-lg font-semibold tracking-tight">JSONPlaceholder Explorer</div>
            <div className="text-xs text-slate-400 -mt-0.5">Next.js 15 · Tailwind · TS</div>
          </div>
        </Link>
        <nav className="flex items-center gap-3">
          <a
            href="https://jsonplaceholder.typicode.com/"
            target="_blank"
            className="btn btn-primary"
          >
            API Docs ↗
          </a>
        </nav>
      </div>
    </header>
  );
}
