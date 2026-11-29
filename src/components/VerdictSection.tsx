"use client";

import React, { useState } from "react";
import {
  DownloadSimple,
  Envelope,
  Gavel,
  GithubLogo,
  LinkedinLogo,
} from "@phosphor-icons/react";
import { LedgerEntry } from "@/lib/ledger";
import { soundEngine } from "@/lib/sound";

interface VerdictSectionProps {
  entries: LedgerEntry[];
}

type VerdictChoice = "Proven" | "Needs more evidence" | "Let's talk";

export default function VerdictSection({ entries }: VerdictSectionProps) {
  const [verdict, setVerdict] = useState<VerdictChoice | null>(null);

  const downloadReceipt = (choice: VerdictChoice) => {
    const canvas = document.createElement("canvas");
    canvas.width = 900;
    canvas.height = 540;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#F2EDE3";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "#0E0E10";
    ctx.lineWidth = 6;
    ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

    ctx.fillStyle = "#0E0E10";
    ctx.font = "bold 36px sans-serif";
    ctx.fillText("REFEREE VERDICT RECEIPT", 54, 88);

    ctx.fillStyle = "#FF4B1F";
    ctx.font = "bold 28px sans-serif";
    ctx.fillText(`VERDICT: ${choice.toUpperCase()}`, 54, 138);

    ctx.fillStyle = "#0E0E10";
    ctx.font = "18px monospace";
    ctx.fillText("Candidate: Muhammad Hasfi Rasya", 54, 190);
    ctx.fillText(`Exhibits Inspected: ${entries.length}`, 54, 224);

    const finalHash =
      entries.length > 0
        ? entries[entries.length - 1].hash
        : "0".repeat(64);
    ctx.fillText(`Final SHA-256: ${finalHash.slice(0, 36)}...`, 54, 258);
    ctx.fillText(`Issued: ${new Date().toISOString()}`, 54, 292);

    ctx.fillStyle = "#3B5BFF";
    ctx.font = "16px monospace";
    ctx.fillText("contacthasfirasya@gmail.com | github.com/hasfi-therasyan", 54, 470);

    const link = document.createElement("a");
    link.download = `verdict-receipt-${choice.toLowerCase().replace(/\s+/g, "-")}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const handleSelect = (choice: VerdictChoice) => {
    soundEngine.playStamp();
    setVerdict(choice);
  };

  return (
    <section
      aria-labelledby="verdict-heading"
      className="rounded-2xl border-2 border-[#0E0E10] bg-[#F2EDE3] p-6 shadow-[6px_6px_0px_#0E0E10] sm:p-10"
    >
      <div className="flex items-center gap-2 font-mono-ledger text-xs uppercase tracking-widest text-[#FF4B1F]">
        <Gavel size={16} weight="duotone" />
        <span>Final Ruling</span>
      </div>

      <h2
        id="verdict-heading"
        className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
      >
        What is your verdict, Referee?
      </h2>
      <p className="mt-2 max-w-xl text-sm text-[#0E0E10]/80">
        Every choice is respected. Nothing is sent anywhere unless you choose to
        reach out.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        {(["Proven", "Needs more evidence", "Let's talk"] as const).map(
          (choice) => (
            <button
              key={choice}
              type="button"
              onClick={() => handleSelect(choice)}
              className={`rounded-xl border-2 border-[#0E0E10] px-5 py-3 text-sm font-bold transition ${
                verdict === choice
                  ? "bg-[#FF4B1F] text-[#F2EDE3] shadow-[3px_3px_0px_#0E0E10]"
                  : "bg-white/75 text-[#0E0E10] hover:bg-[#0E0E10] hover:text-[#F2EDE3]"
              }`}
            >
              {choice}
            </button>
          )
        )}
      </div>

      {verdict && (
        <div className="mt-6 rounded-xl border-2 border-[#0E0E10] bg-[#0E0E10] p-5 text-[#F2EDE3]">
          <p className="font-display text-xl font-bold">
            Thank you for judging the proof — &ldquo;{verdict}&rdquo;.
          </p>
          <p className="mt-1 text-xs text-[#F2EDE3]/75">
            {verdict === "Needs more evidence"
              ? "I'd be glad to walk you through the codebases or live demos in detail."
              : "Let's build something together."}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => downloadReceipt(verdict)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#2FBF71] px-4 py-2 text-xs font-bold text-[#0E0E10] transition hover:bg-[#F2EDE3]"
            >
              <DownloadSimple size={15} weight="bold" />
              Download Verdict Receipt (PNG)
            </button>

            <a
              href="mailto:contacthasfirasya@gmail.com"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#F2EDE3]/30 px-3.5 py-2 text-xs font-semibold hover:border-[#F2EDE3]"
            >
              <Envelope size={14} />
              Email
            </a>
            <a
              href="https://github.com/hasfi-therasyan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#F2EDE3]/30 px-3.5 py-2 text-xs font-semibold hover:border-[#F2EDE3]"
            >
              <GithubLogo size={14} />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/hasfirasya/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#F2EDE3]/30 px-3.5 py-2 text-xs font-semibold hover:border-[#F2EDE3]"
            >
              <LinkedinLogo size={14} />
              LinkedIn
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
