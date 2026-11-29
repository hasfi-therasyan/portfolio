"use client";

import React, { useState } from "react";
import {
  ArrowCounterClockwise,
  LinkBreak,
  ShieldCheck,
  Warning,
} from "@phosphor-icons/react";
import { LedgerEntry } from "@/lib/ledger";

interface LedgerStripProps {
  entries: LedgerEntry[];
  chainValid: boolean;
  onTamper: (index: number, newSummary: string) => void;
  onRestore: () => void;
}

export default function LedgerStrip({
  entries,
  chainValid,
  onTamper,
  onRestore,
}: LedgerStripProps) {
  const [expanded, setExpanded] = useState(false);
  const [cheatText, setCheatText] = useState("Forged weight: 99.9t");

  const handleCheat = () => {
    if (entries.length === 0) return;
    setExpanded(true);
    onTamper(0, cheatText);
  };

  return (
    <aside
      aria-label="SHA-256 Evidence Ledger"
      className="sticky bottom-3 z-40 mx-auto w-full max-w-6xl px-4"
    >
      <div
        className={`rounded-xl border-2 border-[#0E0E10] px-4 py-2.5 shadow-[4px_4px_0px_#0E0E10] transition-colors ${
          chainValid ? "bg-[#0E0E10] text-[#F2EDE3]" : "bg-[#FF4B1F] text-[#F2EDE3]"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 font-mono-ledger text-xs">
            {chainValid ? (
              <ShieldCheck size={18} weight="duotone" className="text-[#2FBF71]" />
            ) : (
              <LinkBreak size={18} weight="bold" className="text-[#F2EDE3]" />
            )}
            <span className="font-semibold uppercase tracking-wider">
              {chainValid
                ? `SHA-256 Ledger · ${entries.length} ${
                    entries.length === 1 ? "Entry" : "Entries"
                  } Verified`
                : "TAMPER DETECTED · Hash Chain Broken"}
            </span>
            {entries.length > 0 && (
              <span className="hidden text-[#F2EDE3]/70 sm:inline">
                Latest: {entries[entries.length - 1].hash.slice(0, 12)}…
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {entries.length > 0 && chainValid && (
              <button
                type="button"
                onClick={handleCheat}
                className="rounded border border-[#FF4B1F] bg-[#FF4B1F]/20 px-2.5 py-1 font-mono-ledger text-xs font-semibold text-[#F2EDE3] transition hover:bg-[#FF4B1F]"
              >
                Try to cheat
              </button>
            )}

            {!chainValid && (
              <button
                type="button"
                onClick={onRestore}
                className="inline-flex items-center gap-1 rounded border border-[#F2EDE3] bg-[#0E0E10] px-2.5 py-1 font-mono-ledger text-xs font-semibold text-[#F2EDE3] transition hover:bg-[#2FBF71] hover:text-[#0E0E10]"
              >
                <ArrowCounterClockwise size={13} />
                Restore integrity
              </button>
            )}

            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="rounded border border-[#F2EDE3]/30 px-2.5 py-1 font-mono-ledger text-xs text-[#F2EDE3] hover:border-[#F2EDE3]"
            >
              {expanded ? "Hide Chain" : "Inspect Chain"}
            </button>
          </div>
        </div>

        {expanded && (
          <div className="mt-3 max-h-56 space-y-2 overflow-y-auto border-t border-[#F2EDE3]/20 pt-3 font-mono-ledger text-xs">
            {entries.length === 0 ? (
              <p className="text-[#F2EDE3]/70">
                Inspect an exhibit above to record your first SHA-256 hash block.
              </p>
            ) : (
              entries.map((entry, idx) => (
                <div
                  key={entry.id}
                  className={`rounded-lg border p-2.5 ${
                    entry.tampered
                      ? "border-[#F2EDE3] bg-[#0E0E10]/80 text-[#FF4B1F]"
                      : "border-[#F2EDE3]/20 bg-[#F2EDE3]/5 text-[#F2EDE3]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold">
                      #{idx + 1} · {entry.title}
                    </span>
                    {entry.tampered ? (
                      <span className="inline-flex items-center gap-1 text-[#FF4B1F]">
                        <Warning size={13} weight="fill" />
                        HASH MISMATCH
                      </span>
                    ) : (
                      <span className="text-[#2FBF71]">VERIFIED</span>
                    )}
                  </div>
                  <p className="mt-1 text-[#F2EDE3]/80">{entry.summary}</p>
                  <p className="mt-1 truncate text-[10px] text-[#F2EDE3]/55">
                    prev: {entry.prevHash.slice(0, 16)}… → hash:{" "}
                    {entry.hash.slice(0, 16)}…
                  </p>
                  {idx === 0 && (
                    <div className="mt-2 flex items-center gap-2">
                      <input
                        type="text"
                        value={cheatText}
                        onChange={(e) => setCheatText(e.target.value)}
                        aria-label="Tamper entry text"
                        className="flex-1 rounded border border-[#F2EDE3]/30 bg-[#0E0E10] px-2 py-1 text-xs text-[#F2EDE3]"
                      />
                      <button
                        type="button"
                        onClick={() => onTamper(0, cheatText)}
                        className="rounded bg-[#FF4B1F] px-2 py-1 text-xs font-semibold text-[#F2EDE3]"
                      >
                        Edit Block #1
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
