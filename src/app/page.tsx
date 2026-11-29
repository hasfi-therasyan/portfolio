"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Clock, SpeakerHigh, SpeakerSlash } from "@phosphor-icons/react";
import Ambient3DScene from "@/components/Ambient3DScene";
import TactileCursor from "@/components/TactileCursor";
import OpeningContract from "@/components/OpeningContract";
import BulkSyncExhibit from "@/components/exhibits/BulkSyncExhibit";
import StakeExhibit from "@/components/exhibits/StakeExhibit";
import FpiGmsExhibit from "@/components/exhibits/FpiGmsExhibit";
import WarehouseExhibit from "@/components/exhibits/WarehouseExhibit";
import FraudShieldExhibit from "@/components/exhibits/FraudShieldExhibit";
import SecondaryEvidence from "@/components/SecondaryEvidence";
import AboutAndVoice from "@/components/AboutAndVoice";
import VerdictSection from "@/components/VerdictSection";
import { computeEntryHash, LedgerEntry } from "@/lib/ledger";
import { soundEngine } from "@/lib/sound";

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const [signed, setSigned] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [entries, setEntries] = useState<LedgerEntry[]>([]);
  const [elapsedSec, setElapsedSec] = useState(0);

  const mainRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const threadRef = useRef<HTMLDivElement | null>(null);
  const dialRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!signed) return;
    const timer = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [signed]);

  useEffect(() => {
    if (!signed) return;
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Staggered hero entrance after contract tear
      gsap.from(".hero-stagger", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
      });

      if (progressRef.current) {
        gsap.to(progressRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.2,
          },
        });
      }

      // Continuous Evidence Thread drawing down the spine
      if (threadRef.current) {
        gsap.to(threadRef.current, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: mainRef.current,
            start: "top 20%",
            end: "bottom 85%",
            scrub: 0.3,
          },
        });
      }

      // Rotating Evidence Key Dial scrubbed to full-page scroll
      if (dialRef.current) {
        gsap.to(dialRef.current, {
          rotation: 360,
          ease: "none",
          scrollTrigger: {
            trigger: mainRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.4,
          },
        });
      }
    }, mainRef);

    return () => ctx.revert();
  }, [signed]);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEngine.enabled = next;
    if (next) soundEngine.playClick();
  };

  const handleLogEvidence = async (
    exhibitId: string,
    title: string,
    summary: string
  ) => {
    if (entries.some((e) => e.exhibitId === exhibitId)) return;

    const index = entries.length;
    const prevHash = index === 0 ? "0".repeat(64) : entries[index - 1].hash;
    const timestamp = new Date().toISOString();
    const hash = await computeEntryHash(
      index,
      exhibitId,
      title,
      summary,
      timestamp,
      prevHash
    );

    const newEntry: LedgerEntry = {
      id: `${exhibitId}-${index}`,
      index,
      exhibitId,
      title,
      summary,
      timestamp,
      prevHash,
      hash,
      tampered: false,
    };

    const next = [...entries, newEntry];
    setEntries(next);
  };

  const formatTimecode = (sec: number) => {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `T+ 00:${m}:${s}`;
  };

  return (
    <div className="relative min-h-screen bg-[#F2EDE3] text-[#0E0E10] paper-grain">
      <TactileCursor />
      <Ambient3DScene />
      {!signed && (
        <OpeningContract
          onSigned={() => setSigned(true)}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
        />
      )}

      {/* Evidence Room Header */}
      <header className="sticky top-0 z-30 border-b border-[#0E0E10]/15 bg-[#F2EDE3]/85 backdrop-blur-md">
        <div
          ref={progressRef}
          className="h-0.5 origin-left scale-x-0 bg-[#FF4B1F]"
          aria-hidden="true"
        />
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#2FBF71]" />
            <span className="font-display text-base font-bold tracking-tight sm:text-lg">
              Muhammad Hasfi Rasya
            </span>
          </div>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 font-mono-ledger text-xs font-medium uppercase tracking-wider text-[#0E0E10]/70 md:flex"
          >
            <a href="#exhibit-bulksync" className="transition hover:text-[#0E0E10]">
              Exhibits
            </a>
            <a href="#secondary-evidence" className="transition hover:text-[#0E0E10]">
              Bench
            </a>
            <a href="#about-voice" className="transition hover:text-[#0E0E10]">
              Voice &amp; Research
            </a>
            <a href="#verdict-heading" className="transition hover:text-[#FF4B1F]">
              Verdict
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundEnabled ? "Mute sound effects" : "Enable sound effects"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0E0E10]/25 bg-[#F2EDE3] text-[#0E0E10] transition hover:border-[#0E0E10]"
            >
              {soundEnabled ? <SpeakerHigh size={16} /> : <SpeakerSlash size={16} />}
            </button>

            <Link
              href="/60-second"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0E0E10] bg-[#0E0E10] px-3.5 py-1.5 text-xs font-semibold text-[#F2EDE3] transition hover:bg-[#FF4B1F] hover:border-[#FF4B1F]"
            >
              <Clock size={14} weight="bold" />
              <span>60-second view</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Spatial Canvas */}
      <main
        ref={mainRef}
        className="relative mx-auto max-w-6xl space-y-16 px-4 py-10 sm:px-6 sm:py-16"
      >
        {/* Scattered Left & Right Sidebar Words (converge on scroll) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-y-0 left-3 z-0 hidden flex-col justify-around font-display text-xs font-bold uppercase tracking-[0.3em] text-[#0E0E10]/20 2xl:flex"
        >
          <span className="sidebar-word-left -rotate-12">EVIDENCE</span>
          <span className="sidebar-word-left rotate-6">SYSTEMS</span>
          <span className="sidebar-word-left -rotate-6">BUILD</span>
          <span className="sidebar-word-left rotate-12">PROOF</span>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-y-0 right-3 z-0 hidden flex-col justify-around font-display text-xs font-bold uppercase tracking-[0.3em] text-[#FF4B1F]/25 2xl:flex"
        >
          <span className="sidebar-word-right rotate-12">ZERO→ONE</span>
          <span className="sidebar-word-right -rotate-6">SHIP</span>
          <span className="sidebar-word-right rotate-6">JUDGE</span>
          <span className="sidebar-word-right -rotate-12">VERDICT</span>
        </div>

        {/* Continuous Red-Orange Evidence Thread Spine */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 bottom-16 left-3 hidden w-0.5 bg-[#0E0E10]/10 lg:block"
        >
          <div
            ref={threadRef}
            className="h-full w-full origin-top scale-y-0 bg-[#FF4B1F]"
          />
        </div>

        {/* Sticky Rotating Evidence Key Dial */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed right-6 bottom-8 z-20 hidden h-20 w-20 items-center justify-center rounded-full border-2 border-[#0E0E10]/20 bg-[#F2EDE3]/80 backdrop-blur-sm xl:flex"
        >
          <div
            ref={dialRef}
            className="relative flex h-14 w-14 items-center justify-center rounded-full border border-dashed border-[#FF4B1F]"
          >
            <span className="h-2 w-2 rounded-full bg-[#FF4B1F]" />
            <span className="absolute -top-1.5 h-2.5 w-0.5 bg-[#0E0E10]" />
          </div>
        </div>
        {/* Opening Dossier — Fullscreen 100% Viewport */}
        <section className="relative flex min-h-[calc(100vh-4.5rem)] flex-col justify-between border-b-2 border-[#0E0E10] pb-12 pt-6">
          <div className="flex items-center justify-between font-mono-ledger text-xs uppercase tracking-[0.22em] text-[#0E0E10]/60">
            <span>Evidence Room · Case #2026-MHR</span>
            <span>Padang, Indonesia</span>
          </div>

          <div className="my-auto flex flex-wrap items-end justify-between gap-6 py-10">
            <div className="max-w-4xl">
              <p className="hero-stagger font-mono-ledger text-xs font-semibold uppercase tracking-[0.22em] text-[#3B5BFF]">
                An Interactive Evidence Dossier
              </p>
              <h1 className="hero-stagger font-display mt-4 text-5xl font-bold leading-[0.95] tracking-tight text-[#0E0E10] sm:text-7xl lg:text-8xl">
                Zero to Working Product.
                <span className="block text-[#FF4B1F]">Judge the Proof.</span>
              </h1>
              <p className="hero-stagger mt-6 max-w-xl text-sm leading-relaxed text-[#0E0E10]/80 sm:text-base">
                Every exhibit below is a playable machine. Inspect the systems,
                test the interactions firsthand, and deliver your final verdict
                at the end.
              </p>
            </div>

            <div className="hero-stagger rubber-stamp rounded-md px-4 py-2 font-mono-ledger text-xs font-bold uppercase tracking-widest">
              Active Case · Open
            </div>
          </div>

          <div className="flex items-center justify-between font-mono-ledger text-xs uppercase tracking-widest text-[#0E0E10]/55">
            <span>Scroll to enter Scene 01</span>
            <span>↓</span>
          </div>
        </section>

        <BulkSyncExhibit
          onLogEvidence={handleLogEvidence}
          isLogged={entries.some((e) => e.exhibitId === "bulksync")}
        />
        <StakeExhibit
          onLogEvidence={handleLogEvidence}
          isLogged={entries.some((e) => e.exhibitId === "stake")}
        />
        <FpiGmsExhibit
          onLogEvidence={handleLogEvidence}
          isLogged={entries.some((e) => e.exhibitId === "fpi-gms")}
        />
        <WarehouseExhibit
          onLogEvidence={handleLogEvidence}
          isLogged={entries.some((e) => e.exhibitId === "warehouse-tms")}
        />
        <FraudShieldExhibit
          onLogEvidence={handleLogEvidence}
          isLogged={entries.some((e) => e.exhibitId === "fraudshield")}
        />

        <SecondaryEvidence onLogEvidence={handleLogEvidence} />
        <AboutAndVoice onLogEvidence={handleLogEvidence} />
        <VerdictSection entries={entries} />
      </main>
    </div>
  );
}
