"use client";

import React, { useState } from "react";
import {
  ArrowSquareOut,
  ChatText,
  CheckCircle,
  ClockCountdown,
  UsersThree,
} from "@phosphor-icons/react";
import { soundEngine } from "@/lib/sound";

interface WarehouseExhibitProps {
  onLogEvidence: (exhibitId: string, title: string, summary: string) => void;
  isLogged: boolean;
}

const ROLES = ["Admin", "Senior Manager", "Manager", "Supervisor"] as const;
type Role = (typeof ROLES)[number];

const ROLE_VISIBILITY: Record<Role, string> = {
  Admin: "Full system audit, all 4-tier delegations, delay alerts & user roles.",
  "Senior Manager": "Department-wide dual-track tasks, bottleneck & delay alerts.",
  Manager: "Assigned team tasks, supervisor approvals & threaded comments.",
  Supervisor: "Field execution checklist, photo/comment updates & shift status.",
};

export default function WarehouseExhibit({
  onLogEvidence,
  isLogged,
}: WarehouseExhibitProps) {
  const [activeRole, setActiveRole] = useState<Role>("Admin");
  const [delegated, setDelegated] = useState(false);

  const handleDelegate = () => {
    soundEngine.playStamp();
    setDelegated(true);
    setActiveRole("Supervisor");
    onLogEvidence(
      "warehouse-tms",
      "Warehouse Task Management",
      "Delegated dual-track task across 4-tier hierarchy to Supervisor"
    );
  };

  return (
    <section
      aria-labelledby="exhibit-warehouse"
      className="exhibit-card relative rounded-2xl border-2 border-[#0E0E10] bg-[#F2EDE3] p-5 shadow-[6px_6px_0px_#0E0E10] sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-[#0E0E10]/15 pb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-[#0E0E10] px-2.5 py-0.5 font-mono-ledger text-xs font-semibold uppercase tracking-wider text-[#F2EDE3]">
              Exhibit 04 · PT Semen Padang
            </span>
            <span className="rounded border border-[#0E0E10]/30 px-2.5 py-0.5 font-mono-ledger text-xs font-semibold uppercase tracking-wider">
              Mobile-First PWA
            </span>
            {isLogged && (
              <span className="inline-flex items-center gap-1 rounded bg-[#2FBF71]/15 px-2.5 py-0.5 font-mono-ledger text-xs font-semibold text-[#136F3D]">
                <CheckCircle size={14} weight="fill" />
                Logged to Ledger
              </span>
            )}
          </div>
          <h2
            id="exhibit-warehouse"
            className="font-display mt-3 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Warehouse Task Management System
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#0E0E10]/80">
            Mobile-first PWA with a 4-tier role hierarchy (Admin, Senior
            Manager, Manager, Supervisor), dual-track task delegation, automated
            delay detection, and real-time threaded comments.
          </p>
        </div>

        <a
          href="https://warehouse-sp.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#0E0E10] bg-[#F2EDE3] px-3.5 py-2 text-xs font-semibold text-[#0E0E10] transition hover:bg-[#0E0E10] hover:text-[#F2EDE3]"
        >
          <span>Live App</span>
          <ArrowSquareOut size={14} />
        </a>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          <div className="flex flex-wrap gap-2">
            {ROLES.map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setActiveRole(role);
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg border-2 px-3 py-1.5 font-mono-ledger text-xs font-semibold transition ${
                  activeRole === role
                    ? "border-[#0E0E10] bg-[#0E0E10] text-[#F2EDE3]"
                    : "border-[#0E0E10]/25 bg-white/60 text-[#0E0E10] hover:border-[#0E0E10]"
                }`}
              >
                <UsersThree size={14} />
                {role}
              </button>
            ))}
          </div>

          <div className="rounded-xl border-2 border-[#0E0E10] bg-white/70 p-4">
            <p className="font-mono-ledger text-xs uppercase tracking-wider text-[#3B5BFF]">
              {activeRole} View
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#0E0E10]">
              {ROLE_VISIBILITY[activeRole]}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3 font-mono-ledger text-xs text-[#0E0E10]/70">
              <span className="inline-flex items-center gap-1">
                <ClockCountdown size={14} className="text-[#FF4B1F]" />
                Delay Detection: Active
              </span>
              <span className="inline-flex items-center gap-1">
                <ChatText size={14} className="text-[#2FBF71]" />
                Threaded Comments: 3
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border-2 border-[#0E0E10] bg-[#0E0E10] p-4 text-[#F2EDE3] lg:col-span-5">
          <div>
            <p className="font-mono-ledger text-xs uppercase tracking-wider text-[#2FBF71]">
              Dual-Track Delegation
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#F2EDE3]/80">
              {delegated
                ? "Task #WH-108 delegated down the chain: Admin → Senior Manager → Manager → Supervisor."
                : "Delegate a sample warehouse inspection task down the 4-tier chain."}
            </p>
          </div>
          <button
            type="button"
            onClick={handleDelegate}
            disabled={delegated}
            className="mt-4 w-full rounded-lg border border-[#F2EDE3] bg-[#FF4B1F] px-4 py-2 text-xs font-semibold text-[#F2EDE3] transition hover:bg-[#2FBF71] hover:text-[#0E0E10] disabled:opacity-50"
          >
            {delegated ? "Delegated to Supervisor ✓" : "Delegate Task Down Chain"}
          </button>
        </div>
      </div>
    </section>
  );
}
