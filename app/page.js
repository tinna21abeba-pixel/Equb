import Link from "next/link";
import { EQUB_PLANS } from "@/lib/plans";
import PublicHeader from "@/components/PublicHeader";
import EqubHeroScene from "@/components/EqubHeroScene";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: { absolute: "Equb - Ethiopian Financial Savings & Lottery Management System" },
  description:
    "Advanced Ethiopian Equb management web application. Configure daily, weekly, biweekly and monthly Equb plans with verifiable lottery draws.",
};

const steps = [
  {
    number: "01",
    title: "Gather the Group",
    text: "Select one of six standardized Equb plans and register participants with verified Ethiopian phone numbers.",
  },
  {
    number: "02",
    title: "Track Round Collections",
    text: "Log member contributions in Ethiopian Birr (ETB), capture bank transaction references, and monitor unpaid members.",
  },
  {
    number: "03",
    title: "Execute Fair Server Lottery",
    text: "Trigger server-validated random lottery draws. Exactly one winner per draw; duplicate winners are mathematically prevented.",
  },
  {
    number: "04",
    title: "Complete Cycle & Reset",
    text: "Once every member has won once, the cycle is marked complete and archived. A new cycle can begin with refreshed eligibility.",
  },
];

const trustHighlights = [
  {
    eyebrow: "PEACE OF MIND",
    title: "Secure & Transparent",
    text: "Your data, member records, and bank references are protected.",
  },
  {
    eyebrow: "SHARED AMBITION",
    title: "Built for Community",
    text: "Grow together, save consistently, and achieve goals faster.",
  },
  {
    eyebrow: "EVERY ROUND",
    title: "Modern & Reliable",
    text: "Powered by verifiable server lottery and structured rounds.",
  },
];

export default function HomePage() {
  return (
    <div id="top" className="home-luxury-page">
      <PublicHeader landing />
      <main>
        <EqubHeroScene />

        <div className="home-sections-wrap">
          <section id="plans" className="home-editorial-section">
            <div className="home-plans-split-header">
              <div>
                <span className="home-eyebrow">YOUR COMMUNITY. YOUR NEXT CHAPTER.</span>
                <h2 className="home-section-heading">
                  Six Standardized
                  <br />
                  Equb Plans
                </h2>
              </div>
              <div className="home-plans-split-aside">
                <p>
                  Engineered for Ethiopian communities,
                  <br />
                  neighborhood associations, and workplace circles.
                </p>
                <span className="home-plans-footnote">
                  All contributions and payouts in Ethiopian Birr (ETB).
                </span>
              </div>
            </div>

            <div className="home-plans-grid">
              {EQUB_PLANS.map((plan) => {
                const formattedPool = new Intl.NumberFormat("en-US", {
                  maximumFractionDigits: 2,
                }).format(plan.targetPool);
                const drawText =
                  plan.lotteryFrequency === "Once every two weeks"
                    ? "Every two weeks"
                    : `${plan.lotteryFrequency} draws`;

                return (
                  <article key={plan.id} className="home-plan-card">
                    <span className="home-plan-tier">{plan.tier}</span>
                    <h3 className="home-plan-title">{plan.name}</h3>
                    <div className="home-plan-amount">
                      <span className="home-plan-number">{formattedPool}</span>
                      <span className="home-plan-currency">ETB</span>
                    </div>
                    <p className="home-plan-desc">{plan.description}</p>
                    <div className="home-plan-meta">
                      <span>{plan.maxMembers} members</span>
                      <span className="home-plan-meta-right">{drawText}</span>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <section id="how-it-works" className="home-editorial-section">
            <div className="home-section-header">
              <span className="home-eyebrow">A CLEAR PATH, FROM START TO FINISH</span>
              <h2 className="home-section-heading">How the Equb Cycle Operates</h2>
              <p className="home-section-subtitle">
                A transparent, 4-stage governance process ensuring financial accountability.
              </p>
            </div>

            <ol className="home-steps-grid">
              {steps.map((step) => (
                <li key={step.number} className="home-step-item">
                  <span className="home-step-num">{step.number}</span>
                  <h3 className="home-step-title">{step.title}</h3>
                  <p className="home-step-desc">{step.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="home-editorial-section">
            <div className="home-section-header">
              <span className="home-eyebrow">GROW TOGETHER, WITH CONFIDENCE</span>
              <h2 className="home-section-heading">Built around your community.</h2>
            </div>

            <div className="home-community-grid">
              {trustHighlights.map((item) => (
                <div key={item.title} className="home-community-item">
                  <span className="home-eyebrow">{item.eyebrow}</span>
                  <h3 className="home-community-title">{item.title}</h3>
                  <p className="home-community-desc">{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="home-cta-section">
            <div className="home-cta-card">
              <div className="home-cta-copy">
                <span className="home-eyebrow">YOUR NEXT CHAPTER STARTS TOGETHER</span>
                <h2 className="home-cta-heading">
                  Turn collective savings into meaningful opportunities.
                </h2>
              </div>
              <div className="home-cta-actions">
                <Link href="/signup" className="home-cta-btn">
                  <span>Start Your Equb</span>
                  <ArrowRight size={16} />
                </Link>
                <Link href="/signin" className="home-cta-signin">
                  Sign In to Account
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="home-footer">
        <div className="home-footer-inner">
          <div className="home-footer-top">
            <div>
              <div className="home-footer-brand">Unity Equb.</div>
              <p className="home-footer-tagline">
                Ethiopian Equb Management &amp; Financial System
              </p>
            </div>
            <nav className="home-footer-nav" aria-label="Footer navigation">
              <a href="#top">Home</a>
              <a href="#plans">Plans</a>
              <a href="#how-it-works">How It Works</a>
            </nav>
          </div>
          <div className="home-footer-bottom">
            <p>All monetary values formatted in Ethiopian Birr (ETB).</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
