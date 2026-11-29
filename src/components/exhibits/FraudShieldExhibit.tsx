"use client";

import React, { useState } from "react";
import { CheckCircle, Flag, ShieldWarning } from "@phosphor-icons/react";
import { soundEngine } from "@/lib/sound";

interface FraudShieldExhibitProps {
  onLogEvidence: (exhibitId: string, title: string, summary: string) => void;
  isLogged: boolean;
}

const SAMPLE_TXS = [
  { id: "CC-901", merchant: "Local Grocery", amount: "$42.10", demoScore: 12 },
  { id: "CC-902", merchant: "03:14 AM Wire · Overseas", amount: "$3,890.00", demoScore: 94 },
  { id: "CC-903", merchant: "Cloud Hosting", amount: "$29.00", demoScore: 8 },
];

export default function FraudShieldExhibit({
  onLogEvidence,
  isLogged,
}: FraudShieldExhibitProps) {
  const [flaggedId, setFlaggedId] = useState<string | null>(null);

  const handleFlag = (id: string) => {
    soundEngine.playStamp();
    setFlaggedId(id);
    onLogEvidence(
      "fraudshield",
      "FraudShield Analytics",
      `Flagged ${id} and compared against demo ML risk score`
    );
  };

  return (
    <section
      aria-labelledby="exhibit-fraudshield"
      className="exhibit-card relative rounded-2xl border-2 border-[#0E0E10] bg-[#F2EDE3] p-5 shadow-[6px_6px_0px_#0E0E10] sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-[#0E0E10]/15 pb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-[#0E0E10] px-2.5 py-0.5 font-mono-ledger text-xs font-semibold uppercase tracking-wider text-[#F2EDE3]">
              Exhibit 05
            </span>
            <span className="rounded border border-[#FF4B1F] bg-[#FF4B1F]/10 px-2.5 py-0.5 font-mono-ledger text-xs font-semibold uppercase tracking-wider text-[#FF4B1F]">
              Demo Risk Score
            </span>
            {isLogged && (
              <span className="inline-flex items-center gap-1 rounded bg-[#2FBF71]/15 px-2.5 py-0.5 font-mono-ledger text-xs font-semibold text-[#136F3D]">
                <CheckCircle size={14} weight="fill" />
                Logged to Ledger
              </span>
            )}
          </div>
          <h2
            id="exhibit-fraudshield"
            className="font-display mt-3 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            FraudShield Analytics
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#0E0E10]/80">
            Web-based credit card fraud detection and audit analytics platform
            using machine learning and risk-based monitoring. Flag a suspicious
            transaction below to compare with the demo ML risk score.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {SAMPLE_TXS.map((tx) => {
          const isFlagged = flaggedId === tx.id;
          return (
            <div
              key={tx.id}
              className={`rounded-xl border-2 p-4 transition ${
                isFlagged
                  ? "border-[#FF4B1F] bg-[#FF4B1F]/10"
                  : "border-[#0E0E10] bg-white/65"
              }`}
            >
              <div className="flex items-center justify-between font-mono-ledger text-xs">
                <span>{tx.id}</span>
                <span className="font-bold">{tx.amount}</span>
              </div>
              <p className="mt-2 text-sm font-bold">{tx.merchant}</p>

              {flaggedId ? (
                <div className="mt-3 rounded border border-[#0E0E10]/20 bg-[#0E0E10] p-2 font-mono-ledger text-xs text-[#F2EDE3]">
                  <span className="inline-flex items-center gap-1">
                    <ShieldWarning
                      size={14}
                      className={tx.demoScore > 70 ? "text-[#FF4B1F]" : "text-[#2FBF71]"}
                    />
                    Demo Risk Score: {tx.demoScore}/100
                  </span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => handleFlag(tx.id)}
                  className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#0E0E10] bg-[#F2EDE3] px-3 py-1.5 text-xs font-semibold hover:bg-[#FF4B1F] hover:text-[#F2EDE3]"
                >
                  <Flag size={13} weight="bold" />
                  Flag Suspicious
                </button>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
