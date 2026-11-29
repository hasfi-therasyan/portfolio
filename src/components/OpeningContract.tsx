"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import {
  Clock,
  Eraser,
  Keyboard,
  PenNib,
  SpeakerHigh,
  SpeakerSlash,
} from "@phosphor-icons/react";
import { soundEngine } from "@/lib/sound";

interface OpeningContractProps {
  onSigned: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const CONTRACT_TEXT =
  "I, Muhammad Hasfi Rasya, claim I can take an idea from zero to a working product. You are the referee. Judge the proof.";

export default function OpeningContract({
  onSigned,
  soundEnabled,
  onToggleSound,
}: OpeningContractProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [hasDrawn, setHasDrawn] = useState(false);
  const [isTearing, setIsTearing] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const topHalfRef = useRef<HTMLDivElement | null>(null);
  const bottomHalfRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Self-writing contract text
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setDisplayedText(CONTRACT_TEXT);
      return;
    }

    let idx = 0;
    const interval = setInterval(() => {
      idx += 2;
      if (idx >= CONTRACT_TEXT.length) {
        setDisplayedText(CONTRACT_TEXT);
        clearInterval(interval);
      } else {
        setDisplayedText(CONTRACT_TEXT.slice(0, idx));
      }
    }, 24);

    return () => clearInterval(interval);
  }, []);

  // Initialize signature canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.scale(dpr, dpr);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 2.6;
      ctx.strokeStyle = "#0E0E10";
    }
  }, []);

  const getCoords = (
    e: React.PointerEvent<HTMLCanvasElement>
  ): { x: number; y: number } => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isTearing) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    canvas.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const { x, y } = getCoords(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || isTearing) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const { x, y } = getCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
    if (!hasDrawn) setHasDrawn(true);
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
    soundEngine.playClick();
  };

  const triggerTear = () => {
    if (isTearing) return;
    setIsTearing(true);
    soundEngine.playStamp();

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      onSigned();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        onSigned();
      },
    });

    tl.to(topHalfRef.current, {
      yPercent: -105,
      rotation: -1.5,
      duration: 0.72,
      ease: "power3.inOut",
    }).to(
      bottomHalfRef.current,
      {
        yPercent: 105,
        rotation: 1.5,
        duration: 0.72,
        ease: "power3.inOut",
      },
      "<"
    );
  };

  const handleKeyboardSign = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();
      ctx.moveTo(24, rect.height * 0.62);
      ctx.bezierCurveTo(
        rect.width * 0.25,
        rect.height * 0.2,
        rect.width * 0.45,
        rect.height * 0.85,
        rect.width * 0.72,
        rect.height * 0.42
      );
      ctx.lineTo(rect.width - 28, rect.height * 0.48);
      ctx.stroke();
      setHasDrawn(true);
    }
    setTimeout(triggerTear, 260);
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-[#F2EDE3] paper-grain"
      role="dialog"
      aria-label="Referee Contract"
    >
      {/* Top Bar */}
      <header className="relative z-20 flex items-center justify-between px-5 py-4 sm:px-8 sm:py-5">
        <div className="flex items-center gap-2 font-mono-ledger text-xs uppercase tracking-widest text-[#0E0E10]/70">
          <span className="inline-block h-2 w-2 rounded-full bg-[#FF4B1F]" />
          <span>Case File #000 — Contract</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? "Mute sound effects" : "Enable sound effects"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0E0E10]/20 bg-[#F2EDE3] text-[#0E0E10] transition hover:border-[#0E0E10] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B5BFF]"
          >
            {soundEnabled ? <SpeakerHigh size={16} /> : <SpeakerSlash size={16} />}
          </button>

          <Link
            href="/60-second"
            className="inline-flex items-center gap-2 rounded-full border border-[#0E0E10] bg-[#0E0E10] px-4 py-2 text-xs font-medium text-[#F2EDE3] transition hover:bg-[#FF4B1F] hover:border-[#FF4B1F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B5BFF]"
          >
            <Clock size={15} weight="bold" />
            <span>Short on time? 60-second view</span>
          </Link>
        </div>
      </header>

      {/* Split Tear Halves */}
      <div
        ref={topHalfRef}
        className="relative z-10 mx-auto flex w-full max-w-2xl flex-1 flex-col justify-end px-6 pb-4 sm:px-10"
      >
        <div className="border-t-2 border-[#0E0E10] pt-6">
          <p className="font-mono-ledger text-xs uppercase tracking-[0.2em] text-[#3B5BFF]">
            Binding Referee Agreement
          </p>
          <h1 className="font-display mt-3 text-2xl font-semibold leading-snug tracking-tight text-[#0E0E10] sm:text-4xl">
            {displayedText}
            <span className="ml-1 inline-block h-6 w-0.5 animate-pulse bg-[#FF4B1F] align-middle sm:h-8" />
          </h1>
        </div>
      </div>

      {/* Perforated Tear Line + Signature Box */}
      <div
        ref={bottomHalfRef}
        className="relative z-10 mx-auto flex w-full max-w-2xl flex-1 flex-col justify-start px-6 pt-4 sm:px-10"
      >
        <div className="my-2 border-t border-dashed border-[#0E0E10]/35" />

        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between text-xs text-[#0E0E10]/70">
            <span className="flex items-center gap-1.5 font-mono-ledger uppercase tracking-wider">
              <PenNib size={14} />
              Sign below (mouse or finger)
            </span>
            {hasDrawn && (
              <button
                type="button"
                onClick={clearSignature}
                className="inline-flex items-center gap-1 font-mono-ledger text-xs text-[#0E0E10]/70 underline hover:text-[#FF4B1F]"
              >
                <Eraser size={13} />
                Clear
              </button>
            )}
          </div>

          <div className="relative rounded-lg border-2 border-[#0E0E10] bg-[#F2EDE3]/90 shadow-[4px_4px_0px_#0E0E10]">
            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="h-32 w-full cursor-crosshair touch-none sm:h-36"
              aria-label="Signature pad"
            />
            {!hasDrawn && (
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center font-mono-ledger text-xs uppercase tracking-widest text-[#0E0E10]/30">
                X ___________________________
              </span>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={triggerTear}
              disabled={!hasDrawn || isTearing}
              className="inline-flex items-center gap-2 rounded-lg border-2 border-[#0E0E10] bg-[#FF4B1F] px-5 py-2.5 text-sm font-semibold text-[#F2EDE3] shadow-[3px_3px_0px_#0E0E10] transition hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_#0E0E10] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Tear &amp; Enter Evidence Room
            </button>

            <button
              type="button"
              onClick={handleKeyboardSign}
              disabled={isTearing}
              className="inline-flex items-center gap-2 rounded-lg border-2 border-[#0E0E10] bg-[#F2EDE3] px-4 py-2.5 text-sm font-medium text-[#0E0E10] transition hover:bg-[#0E0E10] hover:text-[#F2EDE3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B5BFF]"
            >
              <Keyboard size={17} />
              <span>Sign with keyboard</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
