import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowSquareOut,
  DownloadSimple,
  Envelope,
  GithubLogo,
  LinkedinLogo,
} from "@phosphor-icons/react/dist/ssr";

export default function SixtySecondPage() {
  return (
    <div className="min-h-screen bg-[#F2EDE3] text-[#0E0E10] paper-grain">
      <header className="border-b-2 border-[#0E0E10]/15 bg-[#F2EDE3]">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-5 py-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono-ledger text-xs font-semibold uppercase tracking-wider text-[#0E0E10] hover:text-[#FF4B1F]"
          >
            <ArrowLeft size={15} />
            Back to Evidence Room
          </Link>

          <a
            href="/CV_Muhammad_Hasfi_Rasya.pdf"
            download
            className="inline-flex items-center gap-2 rounded-lg border-2 border-[#0E0E10] bg-[#FF4B1F] px-4 py-2 text-xs font-semibold text-[#F2EDE3] shadow-[3px_3px_0px_#0E0E10] transition hover:translate-x-[1px] hover:translate-y-[1px]"
          >
            <DownloadSimple size={16} weight="bold" />
            Download CV (PDF)
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-10 px-5 py-10">
        {/* Intro */}
        <section>
          <p className="font-mono-ledger text-xs uppercase tracking-widest text-[#3B5BFF]">
            60-Second Recruiter Summary
          </p>
          <h1 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-5xl">
            Muhammad Hasfi Rasya
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#0E0E10]/85">
            Computer Science (S.Kom., Universitas Brawijaya, GPA 3.67/4.00) ·
            Co-Founder, MyriaLab · Data Analyst / Programmer at PT Semen Padang ·
            Mobile Developer Lead at Bangkit Academy (Google, GoTo, Tokopedia,
            Traveloka) · IISMA Awardee (Universiti Malaya). Based in Padang,
            Indonesia.
          </p>

          <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold">
            <a
              href="mailto:contacthasfirasya@gmail.com"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0E0E10] px-3.5 py-1.5 hover:bg-[#0E0E10] hover:text-[#F2EDE3]"
            >
              <Envelope size={14} />
              contacthasfirasya@gmail.com
            </a>
            <a
              href="https://github.com/hasfi-therasyan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0E0E10] px-3.5 py-1.5 hover:bg-[#0E0E10] hover:text-[#F2EDE3]"
            >
              <GithubLogo size={14} />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/hasfirasya/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0E0E10] px-3.5 py-1.5 hover:bg-[#0E0E10] hover:text-[#F2EDE3]"
            >
              <LinkedinLogo size={14} />
              LinkedIn
            </a>
          </div>
        </section>

        {/* Key Exhibits */}
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold">Key Projects</h2>

          <div className="rounded-xl border-2 border-[#0E0E10] bg-white/70 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-xl font-bold">
                1. BulkSync Enterprise (PT Semen Padang)
              </h3>
              <a
                href="https://bulksync.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono-ledger text-xs font-semibold text-[#3B5BFF] hover:underline"
              >
                Live <ArrowSquareOut size={13} />
              </a>
            </div>
            <p className="mt-1.5 text-sm text-[#0E0E10]/80">
              Built from scratch as sole developer to digitize bulk raw material
              operations—replacing manual SAP exports and paper weighbridge logs
              with staged SAP import + duplicate detection, shift-locked mobile
              photo approvals, branded print PDF engine, and coal stock charts.
            </p>
          </div>

          <div className="rounded-xl border-2 border-[#0E0E10] bg-white/70 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-xl font-bold">
                2. Stake — Built for the PayPal AI Hackathon
              </h3>
              <a
                href="https://hackathon-stake.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono-ledger text-xs font-semibold text-[#3B5BFF] hover:underline"
              >
                Live <ArrowSquareOut size={13} />
              </a>
            </div>
            <p className="mt-1.5 text-sm text-[#0E0E10]/80">
              Commitment-contract app with PayPal Sandbox authorization holds,
              on-device TensorFlow.js + COCO-SSD photo checks, friend referee
              review, SHA-256 ledger, and Bayesian reliability scoring.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#0E0E10] bg-white/60 p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold">3. FPI-GMS</h3>
                <a
                  href="https://siwatermelon.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-ledger text-xs text-[#3B5BFF] hover:underline"
                >
                  Live
                </a>
              </div>
              <p className="mt-1 text-xs text-[#0E0E10]/80">
                LPG distribution platform with Gmail transaction parsing, invoice
                matching, and 5-role Row Level Security.
              </p>
            </div>

            <div className="rounded-xl border border-[#0E0E10] bg-white/60 p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold">
                  4. Warehouse Task Management
                </h3>
                <a
                  href="https://warehouse-sp.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-ledger text-xs text-[#3B5BFF] hover:underline"
                >
                  Live
                </a>
              </div>
              <p className="mt-1 text-xs text-[#0E0E10]/80">
                Mobile-first PWA with 4-tier role hierarchy, dual-track
                delegation, delay detection, and threaded comments.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
