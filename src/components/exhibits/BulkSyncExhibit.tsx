"use client";

import React, { useState } from "react";
import {
  ArrowSquareOut,
  Camera,
  CheckCircle,
  ChartLineUp,
  FilePdf,
  LockKey,
  Printer,
  Scales,
  Truck,
  WarningCircle,
} from "@phosphor-icons/react";
import { soundEngine } from "@/lib/sound";

interface BulkSyncExhibitProps {
  onLogEvidence: (exhibitId: string, title: string, summary: string) => void;
  isLogged: boolean;
}

const COAL_SERIES = [412, 438, 429, 465, 452, 488, 516.4];

export default function BulkSyncExhibit({
  onLogEvidence,
  isLogged,
}: BulkSyncExhibitProps) {
  const [truckPos, setTruckPos] = useState(0); // 0 to 100
  const [photoCaptured, setPhotoCaptured] = useState(false);
  const [approved, setApproved] = useState(false);
  const [showPdf, setShowPdf] = useState(false);

  const onScale = truckPos >= 80;
  const netWeight = onScale ? 28.4 : Math.round((truckPos / 80) * 28.4 * 10) / 10;

  const handleDrive = () => {
    soundEngine.playClick();
    setTruckPos(100);
  };

  const handleCapture = () => {
    if (!onScale) return;
    soundEngine.playClick();
    setPhotoCaptured(true);
  };

  const handleApprove = () => {
    if (!onScale || !photoCaptured || approved) return;
    soundEngine.playStamp();
    setApproved(true);
    onLogEvidence(
      "bulksync",
      "BulkSync Enterprise",
      "Approved 28.4t Coal entry; SAP duplicate check passed"
    );
  };

  const handleReset = () => {
    soundEngine.playClick();
    setTruckPos(0);
    setPhotoCaptured(false);
    setApproved(false);
    setShowPdf(false);
  };

  // SVG polyline points for TradingView-style chart
  const maxVal = 540;
  const minVal = 390;
  const series = approved ? COAL_SERIES : COAL_SERIES.slice(0, 6);
  const points = series
    .map((val, idx) => {
      const x = (idx / (COAL_SERIES.length - 1)) * 260 + 10;
      const y = 110 - ((val - minVal) / (maxVal - minVal)) * 90;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <section
      aria-labelledby="exhibit-bulksync"
      className="relative rounded-2xl border-2 border-[#0E0E10] bg-[#F2EDE3] p-5 shadow-[6px_6px_0px_#0E0E10] sm:p-8"
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-[#0E0E10]/15 pb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-[#0E0E10] px-2.5 py-0.5 font-mono-ledger text-xs font-semibold uppercase tracking-wider text-[#F2EDE3]">
              Exhibit 01 · Centrepiece
            </span>
            <span className="rounded border border-[#FF4B1F] bg-[#FF4B1F]/10 px-2.5 py-0.5 font-mono-ledger text-xs font-semibold uppercase tracking-wider text-[#FF4B1F]">
              Mock Data Demo
            </span>
            {isLogged && (
              <span className="inline-flex items-center gap-1 rounded bg-[#2FBF71]/15 px-2.5 py-0.5 font-mono-ledger text-xs font-semibold text-[#136F3D]">
                <CheckCircle size={14} weight="fill" />
                Logged to Ledger
              </span>
            )}
          </div>
          <h2
            id="exhibit-bulksync"
            className="font-display mt-3 text-2xl font-bold tracking-tight text-[#0E0E10] sm:text-4xl"
          >
            BulkSync Enterprise — PT Semen Padang
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#0E0E10]/80 sm:text-base">
            Built from scratch as the sole developer to digitize bulk raw material
            operations, replacing manual SAP exports and paper weighbridge logs.
            Includes staged SAP import with duplicate detection, shift-locked
            mobile flow, branded print PDF engine, and coal stock analytics.
          </p>
        </div>

        <a
          href="https://bulksync.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#0E0E10] bg-[#F2EDE3] px-3.5 py-2 text-xs font-semibold text-[#0E0E10] transition hover:bg-[#0E0E10] hover:text-[#F2EDE3]"
        >
          <span>Live App</span>
          <ArrowSquareOut size={15} />
        </a>
      </div>

      {/* Interactive Machine */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Left: Weighbridge & Shift-Locked Flow */}
        <div className="space-y-4 lg:col-span-7">
          {/* Step 1: Weighbridge */}
          <div className="rounded-xl border-2 border-[#0E0E10] bg-white/60 p-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono-ledger text-xs font-semibold uppercase tracking-wider text-[#0E0E10]">
                <Scales size={18} weight="duotone" className="text-[#3B5BFF]" />
                1. Weighbridge &amp; SAP Duplicate Check
              </span>
              <span className="font-mono-ledger text-sm font-bold text-[#0E0E10]">
                {netWeight.toFixed(1)} t
              </span>
            </div>

            {/* Track */}
            <div className="relative mt-4 h-16 rounded-lg border border-[#0E0E10]/25 bg-[#F2EDE3] px-3">
              <div
                className="absolute top-1/2 -translate-y-1/2 transition-all duration-500"
                style={{ left: `calc(${Math.min(truckPos, 78)}% + 8px)` }}
              >
                <Truck
                  size={34}
                  weight="duotone"
                  className={onScale ? "text-[#2FBF71]" : "text-[#0E0E10]"}
                />
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <input
                type="range"
                min={0}
                max={100}
                value={truckPos}
                onChange={(e) => setTruckPos(Number(e.target.value))}
                aria-label="Drive truck onto weighbridge"
                className="h-2 flex-1 cursor-pointer accent-[#0E0E10]"
              />
              <button
                type="button"
                onClick={handleDrive}
                className="rounded-md border border-[#0E0E10] bg-[#0E0E10] px-3 py-1.5 text-xs font-semibold text-[#F2EDE3] transition hover:bg-[#3B5BFF] hover:border-[#3B5BFF]"
              >
                {onScale ? "On Scale" : "Drive onto Scale"}
              </button>
            </div>

            {onScale && (
              <div className="mt-3 flex items-center gap-2 rounded bg-[#2FBF71]/15 px-3 py-1.5 font-mono-ledger text-xs text-[#136F3D]">
                <CheckCircle size={15} weight="fill" />
                <span>SAP Staged ID #SP-9042 · No duplicate ticket detected</span>
              </div>
            )}
          </div>

          {/* Step 2 & 3: Photo Evidence + Shift-Locked Approval */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border-2 border-[#0E0E10] bg-white/60 p-4">
              <div className="flex items-center gap-2 font-mono-ledger text-xs font-semibold uppercase tracking-wider">
                <Camera size={18} weight="duotone" className="text-[#FF4B1F]" />
                2. Photo Evidence
              </div>
              <p className="mt-1.5 text-xs text-[#0E0E10]/70">
                Shift-locked mobile capture (Shift B · 08:14 WIB).
              </p>
              <button
                type="button"
                onClick={handleCapture}
                disabled={!onScale || photoCaptured}
                className="mt-3 w-full rounded-lg border-2 border-[#0E0E10] bg-[#F2EDE3] px-3 py-2 text-xs font-semibold text-[#0E0E10] transition hover:bg-[#0E0E10] hover:text-[#F2EDE3] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {photoCaptured ? "Evidence Captured ✓" : "Capture Photo Evidence"}
              </button>
            </div>

            <div className="rounded-xl border-2 border-[#0E0E10] bg-white/60 p-4">
              <div className="flex items-center gap-2 font-mono-ledger text-xs font-semibold uppercase tracking-wider">
                <LockKey size={18} weight="duotone" className="text-[#2FBF71]" />
                3. Shift Approval
              </div>
              <p className="mt-1.5 text-xs text-[#0E0E10]/70">
                Locks entry &amp; updates coal stock dashboard.
              </p>
              <button
                type="button"
                onClick={handleApprove}
                disabled={!onScale || !photoCaptured || approved}
                className="mt-3 w-full rounded-lg border-2 border-[#0E0E10] bg-[#FF4B1F] px-3 py-2 text-xs font-semibold text-[#F2EDE3] transition hover:bg-[#0E0E10] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {approved ? "Approved & Synced ✓" : "Approve Entry"}
              </button>
            </div>
          </div>
        </div>

        {/* Right: Live Dashboard + Branded PDF Engine */}
        <div className="flex flex-col justify-between rounded-xl border-2 border-[#0E0E10] bg-[#0E0E10] p-4 text-[#F2EDE3] lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono-ledger text-xs uppercase tracking-wider text-[#2FBF71]">
                <ChartLineUp size={16} weight="duotone" />
                Coal Stock Live (Mock)
              </span>
              <span className="font-mono-ledger text-xs text-[#F2EDE3]/60">
                {approved ? "516.4 t (+28.4t)" : "488.0 t"}
              </span>
            </div>

            {/* TradingView-style SVG chart */}
            <div className="mt-3 rounded-lg border border-[#F2EDE3]/15 bg-[#0E0E10] p-2">
              <svg
                viewBox="0 0 280 120"
                className="h-32 w-full"
                role="img"
                aria-label="Simulated coal stock chart"
              >
                <polyline
                  fill="none"
                  stroke="#2FBF71"
                  strokeWidth="2.5"
                  points={points}
                />
                {approved && (
                  <circle cx="270" cy="25" r="4.5" fill="#FF4B1F" />
                )}
              </svg>
            </div>

            {!approved ? (
              <div className="mt-3 flex items-center gap-2 text-xs text-[#F2EDE3]/65">
                <WarningCircle size={15} className="text-[#FF4B1F]" />
                <span>Complete steps 1–3 to convert paper log to live data.</span>
              </div>
            ) : (
              <div className="mt-3 rounded border border-[#2FBF71]/40 bg-[#2FBF71]/10 p-2.5 font-mono-ledger text-xs text-[#2FBF71]">
                Paper log digitized → Dashboard updated &amp; PDF ready.
              </div>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setShowPdf((v) => !v);
              }}
              disabled={!approved}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#F2EDE3]/30 bg-[#F2EDE3] px-3 py-2 text-xs font-semibold text-[#0E0E10] transition hover:bg-[#2FBF71] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <FilePdf size={15} weight="duotone" />
              <span>{showPdf ? "Hide PDF Preview" : "Preview Print PDF"}</span>
            </button>

            {approved && (
              <button
                type="button"
                onClick={handleReset}
                className="rounded-lg border border-[#F2EDE3]/25 px-3 py-2 text-xs text-[#F2EDE3]/80 hover:border-[#F2EDE3]"
              >
                Replay
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Branded Print PDF Preview */}
      {showPdf && approved && (
        <div className="mt-5 rounded-xl border-2 border-[#0E0E10] bg-white p-5 text-[#0E0E10]">
          <div className="flex items-center justify-between border-b border-[#0E0E10]/20 pb-3">
            <div>
              <p className="font-mono-ledger text-[10px] uppercase tracking-widest text-[#3B5BFF]">
                PT Semen Padang · BulkSync Print Engine (Mock)
              </p>
              <h3 className="font-display text-lg font-bold">
                Shift B Weighbridge Manifest #SP-9042
              </h3>
            </div>
            <Printer size={22} weight="duotone" />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3 font-mono-ledger text-xs sm:grid-cols-4">
            <div>
              <span className="text-[#0E0E10]/55">Material</span>
              <p className="font-semibold">Coal (Bituminous)</p>
            </div>
            <div>
              <span className="text-[#0E0E10]/55">Net Weight</span>
              <p className="font-semibold">28.4 Tonnes</p>
            </div>
            <div>
              <span className="text-[#0E0E10]/55">SAP Check</span>
              <p className="font-semibold text-[#136F3D]">Unique</p>
            </div>
            <div>
              <span className="text-[#0E0E10]/55">Status</span>
              <p className="font-semibold text-[#136F3D]">Approved</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
