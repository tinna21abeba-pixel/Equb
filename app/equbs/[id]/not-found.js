import Link from "next/link";

export default function EqubNotFound() {
  return (
    <div className="card card-gold-accent empty-state-box" style={{ maxWidth: "540px", margin: "2.5rem auto" }}>
      <span className="eyebrow-label">404 &middot; Group Unavailable</span>
      <h1 className="card-title">Equb not found</h1>
      <p className="card-subtitle">It may have been deleted, or it does not belong to your account.</p>
      <Link href="/equbs" className="button button-sm">
        Back to your Equbs
      </Link>
    </div>
  );
}