"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import "./equb-hero.css";

const FLOAT_DURATION_MS = 1000;
const BG_CYCLE_INTERVAL_MS = 5000;


const BIRR_NOTES = [
  {
    value: 200,
    label: "200 Ethiopian Birr (Front)",
    cls: "eh-n200",
    imageSrc: "/images/birr-200-front.jpg",
  },
  {
    value: 100,
    label: "100 Ethiopian Birr (Front)",
    cls: "eh-n100",
    imageSrc: "/images/birr-100-front.jpg",
  },
  {
    value: 50,
    label: "50 Ethiopian Birr (Front)",
    cls: "eh-n50",
    imageSrc: "/images/birr-50-front.jpg",
  },
  {
    value: 200,
    label: "200 Ethiopian Birr (Back)",
    cls: "eh-n200",
    imageSrc: "/images/birr-200-back.jpg",
  },
  {
    value: 100,
    label: "100 Ethiopian Birr (Back)",
    cls: "eh-n100",
    imageSrc: "/images/birr-100-back.jpg",
  },
];


const BG_SCENES = [
  {
    id: "car",
    imageSrc: "/images/luxury-car.jpg",
  },
  {
    id: "house",
    imageSrc: "/images/luxury-house.jpg",
  },
  {
    id: "property",
    imageSrc: "/images/luxury-property.jpg",
  },
];

const NOTE_COUNT = 24;


const rand = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return +(x - Math.floor(x)).toFixed(3);
};

const NOTES = Array.from({ length: NOTE_COUNT }, (_, i) => {
  const depth = rand(i + 600); 
  const angle = (i / NOTE_COUNT) * Math.PI * 2;
  const ringRadiusX = 34 + (i % 3) * 8;
  const ringRadiusY = 26 + (i % 2) * 10;
  return {
    ...BIRR_NOTES[i % BIRR_NOTES.length],
    id: i,
  
    sx: +(6 + rand(i) * 88).toFixed(2),
    sy: +(10 + rand(i + 100) * 78).toFixed(2),
    
    ax: +(50 + Math.cos(angle) * ringRadiusX).toFixed(2),
    ay: +(50 + Math.sin(angle) * ringRadiusY).toFixed(2),
    rot0: +((rand(i + 200) - 0.5) * 42).toFixed(1),
    scale: +(0.76 + depth * 0.42).toFixed(3),
    blur: depth < 0.25 ? 1.2 : 0,
    driftX: +((rand(i + 300) - 0.5) * 30).toFixed(1),
    driftY: +((rand(i + 400) - 0.5) * 26).toFixed(1),
    floatDuration: +(3.0 + rand(i + 500) * 2.2).toFixed(2),
    floatDelay: +(-rand(i + 900) * 3).toFixed(2),
    staggerMs: Math.round(rand(i + 1000) * 140),
  };
});

export default function EqubHeroScene() {
  
  const [phase, setPhase] = useState("floating");
  const [activeBgIndex, setActiveBgIndex] = useState(0);
  const timersRef = useRef([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  }, []);

  const startSequence = useCallback(() => {
    clearTimers();

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setPhase("showcase");
      return;
    }

    setPhase("floating");
    setActiveBgIndex(0);

    const showcaseTimer = setTimeout(() => {
      setPhase("showcase");
    }, FLOAT_DURATION_MS);

    timersRef.current = [showcaseTimer];
  }, [clearTimers]);

  useEffect(() => {
    startSequence();
    return clearTimers;
  }, [startSequence, clearTimers]);

  
  useEffect(() => {
    if (phase !== "showcase") return undefined;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const interval = setInterval(() => {
      setActiveBgIndex((prev) => (prev + 1) % BG_SCENES.length);
    }, BG_CYCLE_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [phase]);

  return (
    <section
      className="eh-hero"
      data-phase={phase}
      aria-label="Real Ethiopian Birr pooled into luxury vehicles and homes"
    >
     
      <div className="eh-flag" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className="eh-project-backdrop" data-phase={phase} aria-hidden="true">
        <div className="eh-backdrop-base" />
        {BG_SCENES.map((scene, index) => (
          <div
            key={scene.id}
            className={`eh-backdrop-slide ${index === activeBgIndex ? "is-active" : ""}`}
            style={{ backgroundImage: `url(${scene.imageSrc})` }}
          />
        ))}
        <div className="eh-backdrop-scrim" />
        <div className="eh-backdrop-glow" />
      </div>

    
      <div className="eh-bg-atmosphere" aria-hidden="true">
        <div className="eh-bg-orb eh-bg-orb-slate" />
        <div className="eh-bg-orb eh-bg-orb-gold" />
        <div className="eh-bg-orb eh-bg-orb-teal" />
        <div className="eh-bg-grid" />
      </div>

    
      <div className="eh-birr-layer" aria-hidden="true">
        {NOTES.map((note) => (
          <div
            key={note.id}
            className="eh-note-pos"
            style={{
              "--sx": `${note.sx}%`,
              "--sy": `${note.sy}%`,
              "--ax": `${note.ax}%`,
              "--ay": `${note.ay}%`,
              "--rot0": `${note.rot0}deg`,
              "--scale": note.scale,
              "--blur": `${note.blur}px`,
              "--stagger": `${note.staggerMs}ms`,
              "--drift-x": `${note.driftX}px`,
              "--drift-y": `${note.driftY}px`,
            }}
          >
            <div
              className="eh-note-float"
              style={{
                animationDuration: `${note.floatDuration}s`,
                animationDelay: `${note.floatDelay}s`,
              }}
            >
              <div className={`eh-birr eh-birr--photo ${note.cls}`}>
                <img src={note.imageSrc} alt={note.label} loading="eager" />
              </div>
            </div>
          </div>
        ))}
      </div>

    
      <div className="eh-content">
        <header className="eh-header">
          <h1 className="eh-title">
            Manage Your Money with{" "}
            <span className="eh-title-gold">Unity Equb.</span>{" "}
            <span className="eh-title-subline">Accelerate Your Success.</span>
          </h1>

          <p className="eh-subtitle">
            Bring your community together, manage contributions transparently, and turn collective
            savings into meaningful financial opportunities.
          </p>

          <div className="eh-actions">
            <Link href="/signup" className="button button-gold">
              <span>Start Your Equb</span>
              <ArrowRight size={16} />
            </Link>
            <Link href="/signin" className="button button-secondary eh-ghost">
              Sign In to Account
            </Link>
          </div>

          <div className="eh-status-slot">
            <div className="eh-transition-banner" aria-live="polite">
              <div className="eh-transition-ring" aria-hidden="true">
                <svg viewBox="0 0 44 44">
                  <circle className="eh-ring-track" cx="22" cy="22" r="19" />
                  <circle className="eh-ring-fill" cx="22" cy="22" r="19" />
                </svg>
                <span>ብር</span>
              </div>
              <div className="eh-transition-copy">
                <strong>Pooling Ethiopian Birr…</strong>
                <span>50, 100 &amp; 200 ETB notes uniting into your Equb goal</span>
              </div>
            </div>
          </div>
        </header>
      </div>

     
      <div className="eh-hero-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path
            className="eh-wave-glow"
            d="M0,48 C280,104 540,10 860,54 C1140,92 1320,38 1440,26 L1440,120 L0,120 Z"
          />
          <path
            className="eh-wave-base"
            d="M0,62 C300,112 580,22 900,66 C1160,102 1330,52 1440,42 L1440,120 L0,120 Z"
          />
        </svg>
      </div>
    </section>
  );
}
