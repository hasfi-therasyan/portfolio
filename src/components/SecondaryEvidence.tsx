"use client";

import React, { useState } from "react";
import {
  ArrowSquareOut,
  Dna,
  GameController,
  Moon,
  Sun,
  Truck,
} from "@phosphor-icons/react";
import { soundEngine } from "@/lib/sound";

interface SecondaryEvidenceProps {
  onLogEvidence?: (exhibitId: string, title: string, summary: string) => void;
}

export default function SecondaryEvidence({
  onLogEvidence,
}: SecondaryEvidenceProps) {
  const [gateIndex, setGateIndex] = useState(0);
  const [mlModel, setMlModel] = useState<"logreg" | "xgb">("logreg");
  const [pbmcRes, setPbmcRes] = useState<"0.4" | "0.8" | "1.2">("0.4");
  const [rpgNight, setRpgNight] = useState(false);

  const gates = ["Gate A · Quarry", "Gate B · Weighbridge", "Gate C · Silo"];

  return (
    <section aria-labelledby="secondary-evidence" className="space-y-6">
      <div className="border-b-2 border-[#0E0E10]/15 pb-3">
        <p className="font-mono-ledger text-xs uppercase tracking-widest text-[#3B5BFF]">
          Secondary Evidence Bench
        </p>
        <h2
          id="secondary-evidence"
          className="font-display mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
        >
          Additional Systems &amp; Experiments
        </h2>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {/* TruckLogistics */}
        <div className="exhibit-card rounded-xl border-2 border-[#0E0E10] bg-white/70 p-5 shadow-[4px_4px_0px_#0E0E10]">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono-ledger text-xs font-bold uppercase">
              <Truck size={16} weight="duotone" className="text-[#3B5BFF]" />
              TruckLogistics · PT Semen Padang
            </span>
            <a
              href="https://trucklogistics-sp.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono-ledger text-xs text-[#3B5BFF] hover:underline"
            >
              Live <ArrowSquareOut size={12} />
            </a>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#0E0E10]/80">
            In production for internal audit: Clay &amp; Pozzolan material flow
            monitoring with Admin, Auditor, and Operator roles (Next.js,
            TypeScript, Supabase). <em>Mock data demo below.</em>
          </p>
          <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-[#0E0E10]/20 bg-[#F2EDE3] p-2.5 font-mono-ledger text-xs">
            <span>{gates[gateIndex]}</span>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                const next = (gateIndex + 1) % gates.length;
                setGateIndex(next);
                onLogEvidence?.(
                  "trucklogistics",
                  "TruckLogistics (PT Semen Padang)",
                  `Logged checkpoint pass at ${gates[next]}`
                );
              }}
              className="rounded bg-[#0E0E10] px-2.5 py-1 text-[#F2EDE3] hover:bg-[#3B5BFF]"
            >
              Pass Gate →
            </button>
          </div>
        </div>

        {/* Leukemia Subtype Classification */}
        <div className="exhibit-card rounded-xl border-2 border-[#0E0E10] bg-white/70 p-5 shadow-[4px_4px_0px_#0E0E10]">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono-ledger text-xs font-bold uppercase">
              <Dna size={16} weight="duotone" className="text-[#FF4B1F]" />
              Leukemia Subtype ML
            </span>
            <a
              href="https://zenodo.org/records/21674942"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono-ledger text-xs text-[#3B5BFF] hover:underline"
            >
              Zenodo <ArrowSquareOut size={12} />
            </a>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#0E0E10]/80">
            72 samples, 7,129 probes. Both models hit 94.4% test accuracy, yet
            shared only 2 of their top 15 SHAP genes.
          </p>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMlModel("logreg")}
              className={`rounded px-2.5 py-1 font-mono-ledger text-xs font-semibold ${
                mlModel === "logreg"
                  ? "bg-[#0E0E10] text-[#F2EDE3]"
                  : "border border-[#0E0E10]/25"
              }`}
            >
              LogReg (AUC 0.972)
            </button>
            <button
              type="button"
              onClick={() => setMlModel("xgb")}
              className={`rounded px-2.5 py-1 font-mono-ledger text-xs font-semibold ${
                mlModel === "xgb"
                  ? "bg-[#0E0E10] text-[#F2EDE3]"
                  : "border border-[#0E0E10]/25"
              }`}
            >
              XGBoost (AUC 0.986)
            </button>
          </div>
        </div>

        {/* PBMC Clustering */}
        <div className="exhibit-card rounded-xl border-2 border-[#0E0E10] bg-white/70 p-5 shadow-[4px_4px_0px_#0E0E10]">
          <div className="flex items-center justify-between">
            <span className="font-mono-ledger text-xs font-bold uppercase">
              PBMC scRNA-seq · Illustrative
            </span>
            <a
              href="https://zenodo.org/records/21846393"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono-ledger text-xs text-[#3B5BFF] hover:underline"
            >
              Zenodo <ArrowSquareOut size={12} />
            </a>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#0E0E10]/80">
            Broad lineages stay stable while finer subtypes split at higher
            resolution; pairwise ARI never exceeds 0.53.
          </p>
          <div className="mt-3 flex items-center justify-between">
            <div className="flex gap-1.5">
              {(["0.4", "0.8", "1.2"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setPbmcRes(r)}
                  className={`rounded px-2.5 py-1 font-mono-ledger text-xs font-semibold ${
                    pbmcRes === r
                      ? "bg-[#3B5BFF] text-[#F2EDE3]"
                      : "border border-[#0E0E10]/25"
                  }`}
                >
                  res {r}
                </button>
              ))}
            </div>
            <span className="font-mono-ledger text-xs text-[#0E0E10]/70">
              {pbmcRes === "0.4"
                ? "4 clusters"
                : pbmcRes === "0.8"
                ? "7 clusters"
                : "11 clusters"}
            </span>
          </div>
        </div>

        {/* Browser RPG + LMS + Loveflix */}
        <div className="exhibit-card rounded-xl border-2 border-[#0E0E10] bg-white/70 p-5 shadow-[4px_4px_0px_#0E0E10]">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono-ledger text-xs font-bold uppercase">
              <GameController size={16} weight="duotone" className="text-[#2FBF71]" />
              Zero-Framework Browser RPG
            </span>
            <a
              href="https://worldmadeforyou.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono-ledger text-xs text-[#3B5BFF] hover:underline"
            >
              Play <ArrowSquareOut size={12} />
            </a>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#0E0E10]/80">
            Turn-based combat, platformer physics, day/night world map, and Web
            Audio sound with zero frameworks. Also led{" "}
            <strong>AI-integrated LMS</strong>,{" "}
            <strong>n8n/Zapier AI workflows</strong>, and{" "}
            <strong>Loveflix (2023)</strong>.
          </p>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setRpgNight((n) => !n);
            }}
            className={`mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[#0E0E10] px-3 py-1.5 font-mono-ledger text-xs font-semibold transition ${
              rpgNight
                ? "bg-[#0E0E10] text-[#F2EDE3]"
                : "bg-[#F2EDE3] text-[#0E0E10]"
            }`}
          >
            {rpgNight ? <Moon size={14} /> : <Sun size={14} />}
            {rpgNight ? "Night Cycle Active" : "Day Cycle Active"}
          </button>
        </div>
      </div>
    </section>
  );
}
