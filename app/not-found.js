import Link from "next/link";

export default function NotFound() {
  return (
    <div className="auth-page-shell">
      <header className="auth-header">
        <Link href="/" className="auth-wordmark">
          Unity Equb.
        </Link>
      </header>
      <main className="auth-main">
        <div className="narrow">
          <div className="auth-card" style={{ textAlign: "center" }}>
            <span className="eyebrow-label">404 &middot; Not Found</span>
            <h1 className="card-title" style={{ fontSize: "1.5rem" }}>
              Page not found
            </h1>
            <p className="card-subtitle">
              The page you are looking for does not exist or has been moved.
            </p>
            <Link href="/" className="button button-sm">
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}