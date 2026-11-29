"use client";

import React, { useState } from "react";
import {
  ArrowSquareOut,
  CheckCircle,
  CurrencyDollar,
  GithubLogo,
  Handshake,
  ShieldCheck,
  UserCheck,
} from "@phosphor-icons/react";
import { soundEngine } from "@/lib/sound";

interface StakeExhibitProps {
  onLogEvidence: (exhibitId: string, title: string, summary: string) => void;
  isLogged: boolean;
}

export default function StakeExhibit({
  onLogEvidence,
  isLogged,
}: StakeExhibitProps) {
  const [goal, setGoal] = useState("Ship MVP before Sunday 23:59");
  const [stakeAmount, setStakeAmount] = useState<number>(25);
  const [beneficiary, setBeneficiary] = useState("Local Animal Shelter");
  const [referee, setReferee] = useState("Trusted Teammate");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmitProof = () => {
    if (submitted) return;
    soundEngine.playStamp();
    setSubmitted(true);
    onLogEvidence(
      "stake",
      "PayPal AI Hackathon: Stake",
      `Locked $${stakeAmount} play-stake on "${goal}" · Referee: ${referee}`
    );
  };

  return (
    <section
      aria-labelledby="exhibit-stake"
      className="exhibit-card relative rounded-2xl border-2 border-[#0E0E10] bg-[#F2EDE3] p-5 shadow-[6px_6px_0px_#0E0E10] sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-[#0E0E10]/15 pb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-[#0E0E10] px-2.5 py-0.5 font-mono-ledger text-xs font-semibold uppercase tracking-wider text-[#F2EDE3]">
              Exhibit 02
            </span>
            <span className="rounded border border-[#3B5BFF] bg-[#3B5BFF]/10 px-2.5 py-0.5 font-mono-ledger text-xs font-semibold uppercase tracking-wider text-[#3B5BFF]">
              Built for the PayPal AI Hackathon
            </span>
            {isLogged && (
              <span className="inline-flex items-center gap-1 rounded bg-[#2FBF71]/15 px-2.5 py-0.5 font-mono-ledger text-xs font-semibold text-[#136F3D]">
                <CheckCircle size={14} weight="fill" />
                Logged to Ledger
              </span>
            )}
          </div>
          <h2
            id="exhibit-stake"
            className="font-display mt-3 text-2xl font-bold tracking-tight text-[#0E0E10] sm:text-3xl"
          >
            Stake — &ldquo;Procrastination thrives when quitting is free.&rdquo;
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#0E0E10]/80">
            Co-built with a teammate for the PayPal AI Hackathon. Features PayPal
            Sandbox authorization holds, on-device photo-object checks
            (TensorFlow.js + COCO-SSD), friend referee review, tamper-evident
            SHA-256 ledger, and Bayesian reliability scoring. AI assists, but a
            trusted human has the final say.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <a
            href="https://hackathon-stake.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#0E0E10] bg-[#0E0E10] px-3.5 py-2 text-xs font-semibold text-[#F2EDE3] transition hover:bg-[#3B5BFF] hover:border-[#3B5BFF]"
          >
            <span>Live App</span>
            <ArrowSquareOut size={14} />
          </a>
          <a
            href="https://lnkd.in/gaxMdBe2"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#0E0E10] bg-[#F2EDE3] px-3.5 py-2 text-xs font-semibold text-[#0E0E10] transition hover:bg-[#0E0E10] hover:text-[#F2EDE3]"
          >
            <GithubLogo size={14} />
            <span>Code</span>
          </a>
        </div>
      </div>

      {/* Playable Contract Table */}
      <div className="mt-6 grid gap-5 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-xl border-2 border-[#0E0E10] bg-white/65 p-4">
            <label
              htmlFor="stake-goal"
              className="block font-mono-ledger text-xs font-semibold uppercase tracking-wider text-[#0E0E10]/70"
            >
              1. Lock Pretend Goal
            </label>
            <input
              id="stake-goal"
              type="text"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              disabled={submitted}
              className="mt-2 w-full rounded-lg border border-[#0E0E10]/30 bg-[#F2EDE3] px-3 py-2 text-sm font-medium text-[#0E0E10] focus:border-[#3B5BFF] focus:outline-none"
            />

            <div className="mt-4">
              <span className="block font-mono-ledger text-xs font-semibold uppercase tracking-wider text-[#0E0E10]/70">
                2. Put Play-Money on the Table (Demo Only)
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {[10, 25, 50, 100].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    disabled={submitted}
                    onClick={() => {
                      soundEngine.playClick();
                      setStakeAmount(amt);
                    }}
                    className={`inline-flex items-center gap-1 rounded-lg border-2 px-3 py-1.5 font-mono-ledger text-xs font-bold transition ${
                      stakeAmount === amt
                        ? "border-[#0E0E10] bg-[#2FBF71] text-[#0E0E10]"
                        : "border-[#0E0E10]/25 bg-[#F2EDE3] text-[#0E0E10] hover:border-[#0E0E10]"
                    }`}
                  >
                    <CurrencyDollar size={14} weight="bold" />
                    {amt}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="stake-beneficiary"
                  className="block font-mono-ledger text-xs font-semibold uppercase tracking-wider text-[#0E0E10]/70"
                >
                  3. Beneficiary
                </label>
                <select
                  id="stake-beneficiary"
                  value={beneficiary}
                  onChange={(e) => setBeneficiary(e.target.value)}
                  disabled={submitted}
                  className="mt-1.5 w-full rounded-lg border border-[#0E0E10]/30 bg-[#F2EDE3] px-2.5 py-2 text-xs font-medium"
                >
                  <option>Local Animal Shelter</option>
                  <option>Open Source Fund</option>
                  <option>Community Library</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="stake-referee"
                  className="block font-mono-ledger text-xs font-semibold uppercase tracking-wider text-[#0E0E10]/70"
                >
                  4. Human Referee
                </label>
                <select
                  id="stake-referee"
                  value={referee}
                  onChange={(e) => setReferee(e.target.value)}
                  disabled={submitted}
                  className="mt-1.5 w-full rounded-lg border border-[#0E0E10]/30 bg-[#F2EDE3] px-2.5 py-2 text-xs font-medium"
                >
                  <option>Trusted Teammate</option>
                  <option>Mentor</option>
                  <option>Study Partner</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Right: AI + Human Referee Verdict */}
        <div className="flex flex-col justify-between rounded-xl border-2 border-[#0E0E10] bg-[#0E0E10] p-5 text-[#F2EDE3] lg:col-span-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between font-mono-ledger text-xs">
              <span className="text-[#2FBF71]">COCO-SSD + BAYESIAN</span>
              <span className="text-[#F2EDE3]/60">DEMO HOLD: ${stakeAmount}</span>
            </div>

            <div className="rounded-lg border border-[#F2EDE3]/15 bg-[#F2EDE3]/5 p-3 text-xs leading-relaxed text-[#F2EDE3]/85">
              {submitted ? (
                <div className="space-y-2">
                  <p className="flex items-center gap-1.5 font-semibold text-[#2FBF71]">
                    <ShieldCheck size={16} weight="fill" />
                    On-device object check passed (0.91 conf.)
                  </p>
                  <p className="flex items-center gap-1.5 text-[#F2EDE3]/80">
                    <UserCheck size={16} className="text-[#3B5BFF]" />
                    Sent to {referee} for final human verdict.
                  </p>
                </div>
              ) : (
                <p>
                  Submit proof to run the simulated on-device object check and
                  route the hold to <strong>{referee}</strong>.
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleSubmitProof}
            disabled={submitted}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#F2EDE3] bg-[#FF4B1F] px-4 py-2.5 text-xs font-semibold text-[#F2EDE3] transition hover:bg-[#2FBF71] hover:text-[#0E0E10] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Handshake size={16} weight="bold" />
            <span>{submitted ? "Proof Submitted ✓" : "Submit Proof to Referee"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
