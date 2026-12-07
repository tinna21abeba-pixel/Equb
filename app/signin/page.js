import Link from "next/link";
import { redirect } from "next/navigation";
import { Lock } from "lucide-react";
import ActionForm from "@/components/ActionForm";
import { signIn } from "@/app/actions";
import { signInFields } from "@/lib/fields";
import { getUser } from "@/lib/session";
import { safeNext } from "@/lib/redirect";

export const metadata = {
  title: "Sign in",
  description: "Sign in to manage your Equb groups, contributions and payouts.",
};

export default async function SignInPage({ searchParams }) {
  const { next } = await searchParams;
  if (await getUser()) redirect(safeNext(next));

  return (
    <div className="auth-page-shell">
      <header className="auth-header">
        <Link href="/" className="auth-wordmark">
          Unity Equb.
        </Link>
        <nav className="auth-nav-links" aria-label="Authentication navigation">
          <Link href="/" className="auth-nav-link">
            Home
          </Link>
          <Link href="/signup" className="button button-sm">
            Start Your Equb
          </Link>
        </nav>
      </header>

      <main className="auth-main">
        <div className="narrow">
          <div className="auth-card">
            <div className="card-header-row" style={{ marginBottom: "0.4rem" }}>
              <div>
                <span className="eyebrow-label">Organizer Access</span>
                <h1 className="card-title" style={{ fontSize: "1.45rem", marginBottom: 0 }}>
                  Sign In to Account
                </h1>
              </div>
              <div className="brand-icon-box" style={{ width: "36px", height: "36px" }}>
                <Lock size={16} />
              </div>
            </div>
            <p className="card-subtitle">
              Access your account to manage Equb groups, member contributions, and lottery rounds.
            </p>
            <ActionForm
              action={signIn}
              fields={signInFields}
              submit="Sign In"
              hidden={{ next: safeNext(next) }}
            />
            <p className="hint" style={{ marginTop: "1.25rem", textAlign: "center" }}>
              New organizer?{" "}
              <Link href="/signup" className="gold-text font-bold">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </main>

      <footer className="auth-footer">
        <span>Ethiopian Equb Management &amp; Financial System</span>
        <span>All monetary values formatted in Ethiopian Birr (ETB).</span>
      </footer>
    </div>
  );
}