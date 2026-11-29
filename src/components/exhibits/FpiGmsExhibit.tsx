"use client";

import React, { useState } from "react";
import {
  ArrowSquareOut,
  CheckCircle,
  EnvelopeSimple,
  Receipt,
  Shield,
} from "@phosphor-icons/react";
import { soundEngine } from "@/lib/sound";

interface FpiGmsExhibitProps {
  onLogEvidence: (exhibitId: string, title: string, summary: string) => void;
  isLogged: boolean;
}

const TRANSACTIONS = [
  { id: "TX-401", sender: "PT Mitra Gas", amount: "Rp 14.500.000", invoice: "INV-2026-081" },
  { id: "TX-402", sender: "Agen Sinar LPG", amount: "Rp 8.200.000", invoice: "INV-2026-082" },
  { id: "TX-403", sender: "CV Bumi Energi", amount: "Rp 21.000.000", invoice: "INV-2026-083" },
];

export default function FpiGmsExhibit({
  onLogEvidence,
  isLogged,
}: FpiGmsExhibitProps) {
  const [matched, setMatched] = useState<string[]>([]);

  const handleMatchAll = () => {
    soundEngine.playStamp();
    setMatched(TRANSACTIONS.map((t) => t.id));
    onLogEvidence(
      "fpi-gms",
      "FPI-GMS (PT Firman Putra Inti)",
      "Reconciled 3 incoming Gmail transactions to LPG invoices (5-role RLS)"
    );
  };

  return (
    <section
      aria-labelledby="exhibit-fpigms"
      className="exhibit-card relative rounded-2xl border-2 border-[#0E0E10] bg-[#F2EDE3] p-5 shadow-[6px_6px_0px_#0E0E10] sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-[#0E0E10]/15 pb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-[#0E0E10] px-2.5 py-0.5 font-mono-ledger text-xs font-semibold uppercase tracking-wider text-[#F2EDE3]">
              Exhibit 03 · Freelance
            </span>
            <span className="rounded border border-[#0E0E10]/30 px-2.5 py-0.5 font-mono-ledger text-xs font-semibold uppercase tracking-wider">
              5-Role RLS
            </span>
            {isLogged && (
              <span className="inline-flex items-center gap-1 rounded bg-[#2FBF71]/15 px-2.5 py-0.5 font-mono-ledger text-xs font-semibold text-[#136F3D]">
                <CheckCircle size={14} weight="fill" />
                Logged to Ledger
              </span>
            )}
          </div>
          <h2
            id="exhibit-fpigms"
            className="font-display mt-3 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            FPI-GMS — PT Firman Putra Inti
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#0E0E10]/80">
            LPG distribution platform for scheduling, invoicing, and payment
            reconciliation. Incoming Gmail transactions are parsed and matched to
            invoices with Row Level Security across five roles.
          </p>
        </div>

        <a
          href="https://siwatermelon.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#0E0E10] bg-[#F2EDE3] px-3.5 py-2 text-xs font-semibold text-[#0E0E10] transition hover:bg-[#0E0E10] hover:text-[#F2EDE3]"
        >
          <span>Live App</span>
          <ArrowSquareOut size={14} />
        </a>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {TRANSACTIONS.map((tx) => {
          const isMatched = matched.includes(tx.id);
          return (
            <div
              key={tx.id}
              className={`rounded-xl border-2 p-4 transition-all duration-300 ${
                isMatched
                  ? "border-[#2FBF71] bg-[#2FBF71]/10"
                  : "border-[#0E0E10] bg-white/65"
              }`}
            >
              <div className="flex items-center justify-between font-mono-ledger text-xs">
                <span className="inline-flex items-center gap-1 text-[#3B5BFF]">
                  <EnvelopeSimple size={15} weight="duotone" />
                  {tx.id}
                </span>
                <span className="inline-flex items-center gap-1 text-[#0E0E10]/60">
                  <Shield size={13} />
                  RLS
                </span>
              </div>
              <p className="mt-2 text-sm font-bold">{tx.sender}</p>
              <p className="font-mono-ledger text-xs text-[#0E0E10]/75">
                {tx.amount}
              </p>
              <div className="mt-3 flex items-center justify-between border-t border-[#0E0E10]/15 pt-2.5 font-mono-ledger text-xs">
                <span className="inline-flex items-center gap-1">
                  <Receipt size={14} />
                  {tx.invoice}
                </span>
                <span
                  className={
                    isMatched ? "font-bold text-[#136F3D]" : "text-[#0E0E10]/45"
                  }
                >
                  {isMatched ? "MATCHED ✓" : "PENDING"}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={handleMatchAll}
          disabled={matched.length === TRANSACTIONS.length}
          className="rounded-lg border-2 border-[#0E0E10] bg-[#0E0E10] px-4 py-2 text-xs font-semibold text-[#F2EDE3] transition hover:bg-[#2FBF71] hover:text-[#0E0E10] disabled:opacity-45"
        >
          {matched.length === TRANSACTIONS.length
            ? "All Invoices Reconciled ✓"
            : "Parse & Snap Gmail Payments"}
        </button>
      </div>
    </section>
  );
}
