import { Link } from "@tanstack/react-router";

export function NotFound() {
  return (
    <div className="min-h-screen grid place-items-center px-6 pt-40">
      <div className="text-center max-w-xl">
        <p className="eyebrow">Error 404</p>
        <h1 className="font-display text-[22vw] md:text-[14rem] leading-[0.85] mt-6">404</h1>
        <p className="mt-6 text-ink-muted">The page you're looking for has drifted out to sea.</p>
        <Link to="/" className="btn-ink mt-10">Return home</Link>
      </div>
    </div>
  );
}
