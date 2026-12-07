import Link from "next/link";
import { redirect } from "next/navigation";
import { UserPlus } from "lucide-react";
import ActionForm from "@/components/ActionForm";
import { signUp } from "@/app/actions";
import { signUpFields } from "@/lib/fields";
import { getUser } from "@/lib/session";

export const metadata = {
  title: "Sign up",
  description: "Create an organizer account to establish your Equb savings circles.",
};

export default async function SignUpPage() {
  if (await getUser()) redirect("/equbs");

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
          <Link href="/signin" className="button button-sm button-secondary">
            Sign In
          </Link>
        </nav>
      </header>

      <main className="auth-main">
        <div className="narrow">
          <div className="auth-card">
            <div className="card-header-row" style={{ marginBottom: "0.4rem" }}>
              <div>
                <span className="eyebrow-label">Your Next Chapter Starts Together</span>
                <h1 className="card-title" style={{ fontSize: "1.45rem", marginBottom: 0 }}>
                  Register Organizer Account
                </h1>
              </div>
              <div className="brand-icon-box" style={{ width: "36px", height: "36px" }}>
                <UserPlus size={16} />
              </div>
            </div>
            <p className="card-subtitle">
              Set up your account to start organizing community and workplace Equb groups.
            </p>
            <ActionForm action={signUp} fields={signUpFields} submit="Create Account" />
            <p className="hint" style={{ marginTop: "1.25rem", textAlign: "center" }}>
              Already registered?{" "}
              <Link href="/signin" className="gold-text font-bold">
                Sign in to account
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