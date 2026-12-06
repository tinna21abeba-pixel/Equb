import { Fragment } from "react";
import { EQUB_PLANS } from "@/lib/plans";
import { formatETB } from "@/lib/format";
import PublicHeader from "@/components/PublicHeader";
import EqubHeroScene from "@/components/EqubHeroScene";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Coins,
  Crown,
  Gift,
  ShieldCheck,
  TrendingUp,
  Trophy,
  Users,
  Wallet,
  Zap,
} from "lucide-react";

export const metadata = {
  title: { absolute: "Equb - Ethiopian Financial Savings & Lottery Management System" },
  description:
    "Advanced Ethiopian Equb management web application. Configure daily, weekly, biweekly and monthly Equb plans with verifiable lottery draws.",
};

const PLAN_THEMES = {
  "daily-300": { icon: Coins, tone: "tone-blue" },
  "daily-500": { icon: TrendingUp, tone: "tone-emerald" },
  "weekly-1000": { icon: Calendar, tone: "tone-purple" },
  "biweekly-2000": { icon: Gift, tone: "tone-amber" },
  "monthly-standard": { icon: Users, tone: "tone-teal" },
  "monthly-premium": { icon: Crown, tone: "tone-cobalt" },
};

const steps = [
  {
    number: 1,
    icon: Users,
    tone: "tone-blue",
    title: "Gather the Group",
    text: "Select one of six standardized Equb plans and register participants with verified Ethiopian phone numbers.",
  },
  {
    number: 2,
    icon: Wallet,
    tone: "tone-cobalt",
    title: "Track Round Collections",
    text: "Log member contributions in Ethiopian Birr (ETB), capture bank transaction references, and monitor unpaid members.",
  },
  {
    number: 3,
    icon: Trophy,
    tone: "tone-sky",
    title: "Execute Fair Server Lottery",
    text: "Trigger server-validated random lottery draws. Exactly one winner per draw; duplicate winners are mathematically prevented.",
  },
  {
    number: 4,
    icon: CheckCircle2,
    tone: "tone-teal",
    title: "Complete Cycle & Reset",
    text: "Once every member has won once, the cycle is marked complete and archived. A new cycle can begin with refreshed eligibility.",
  },
];

const trustHighlights = [
  {
    icon: ShieldCheck,
    title: "Secure & Transparent",
    text: "Your data, member records, and bank references are protected.",
  },
  {
    icon: Users,
    title: "Built for Community",
    text: "Grow together, save consistently, and achieve goals faster.",
  },
  {
    icon: Zap,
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

        <section id="plans" className="dashboard-main-viewport" style={{ paddingBottom: "3.5rem" }}>
          <div className="card-header-row home-plans-header">
            <h2 className="page-title">Six Standardized Equb Plans</h2>
            <p className="page-subtitle">
              Engineered for Ethiopian communities, neighborhood associations, and workplace circles.
            </p>
          </div>

          <div className="plan-selection-grid">
            {EQUB_PLANS.map((plan) => {
              const theme = PLAN_THEMES[plan.id] || { icon: Calendar, tone: "tone-blue" };
              const PlanIcon = theme.icon;
              return (
                <div key={plan.id} className={`plan-card-option ${theme.tone}`}>
                  <div className="plan-card-main">
                    <div className="plan-card-left">
                      <span className="plan-tier-label">
                        <span className="plan-tier-dot" aria-hidden="true" />
                        {plan.tier}
                      </span>
                      <h3 className="plan-card-name">{plan.name}</h3>
                      <div className="plan-card-amount">{formatETB(plan.targetPool)}</div>
                      <p className="plan-card-desc">{plan.description}</p>
                      <div className="plan-card-meta-pills">
                        <span className="plan-meta-chip">
                          <Users size={13} aria-hidden="true" />
                          {plan.maxMembers} members
                        </span>
                        <span className="plan-meta-chip">
                          {formatETB(plan.contributionAmount)} · {plan.lotteryFrequency}
                        </span>
                      </div>
                    </div>
                    <div className="plan-card-visual" aria-hidden="true">
                      <div className="plan-visual-orb">
                        <PlanIcon size={32} strokeWidth={1.75} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div id="how-it-works" className="card home-cycle-card">
            <h2 className="card-title">How the Equb Cycle Operates</h2>
            <p className="card-subtitle">
              A transparent, 4-stage governance process ensuring financial accountability.
            </p>
            <ol className="steps">
              {steps.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <Fragment key={step.title}>
                    <li className={step.tone}>
                      <span className="step-num-badge">{step.number}</span>
                      <div className="step-icon-inline" aria-hidden="true">
                        <Icon size={28} strokeWidth={1.85} />
                      </div>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </li>
                    {idx < steps.length - 1 && (
                      <li className="step-arrow-sep" aria-hidden="true">
                        <ArrowRight size={18} />
                      </li>
                    )}
                  </Fragment>
                );
              })}
            </ol>
          </div>

          <div className="home-trust-strip">
            {trustHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="home-trust-item">
                  <div className="home-trust-icon" aria-hidden="true">
                    <Icon size={24} />
                  </div>
                  <div>
                    <h3 className="home-trust-title">{item.title}</h3>
                    <p className="home-trust-text">{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="home-footer">
        <div className="home-footer-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path
              className="home-footer-wave-glow"
              d="M0,44 C360,12 720,76 1080,34 C1260,14 1360,26 1440,38 L1440,80 L0,80 Z"
            />
            <path
              className="home-footer-wave-base"
              d="M0,58 C380,28 740,82 1100,46 C1270,30 1370,40 1440,50 L1440,80 L0,80 Z"
            />
          </svg>
        </div>
        <div className="home-footer-inner">
          <p>
            Ethiopian Equb Management &amp; Financial System &middot; All monetary values formatted in Ethiopian
            Birr (ETB).
          </p>
        </div>
      </footer>
    </div>
  );
}
