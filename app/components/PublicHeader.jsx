import Link from "next/link";
import { School, ArrowRight, Home } from "lucide-react";

export default function PublicHeader({ landing = false }) {
  return (
    <header className="bar">
      <div className="bar-inner">
        <Link href="/" className="brand-lockup" aria-label="Equb home">
          <div className="brand-icon-box">
            <School className="brand-svg" size={20} />
          </div>
          <div>
            <span className="brand-title">Unity Equb</span>
            <span className="brand-subtitle">ኣንድነት ዕቁብ</span>
          </div>
        </Link>

        {landing && (
          <nav className="bar-center-links" aria-label="Landing sections">
            <a href="#top" className="bar-nav-link is-active">
              <Home size={14} aria-hidden="true" />
              <span>Home</span>
            </a>
            <a href="#plans" className="bar-nav-link">
              Plans
            </a>
            <a href="#how-it-works" className="bar-nav-link">
              How It Works
            </a>
          </nav>
        )}

        <nav className="nav-group" aria-label="Main navigation">
          <Link href="/signin" className="button button-sm button-secondary">
            Sign In
          </Link>
          <Link href="/signup" className="button button-sm button-gold">
            <span>Get Started</span>
            <ArrowRight size={14} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
