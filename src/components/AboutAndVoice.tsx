"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowSquareOut,
  CaretDown,
  FileText,
  Microphone,
  Waveform,
} from "@phosphor-icons/react";

const CASE_FILES = [
  {
    title:
      "AI-Generated and Human-Authored Geopolitical Narratives on the Indonesia–South China Sea Dispute",
    meta: "Aug 2026 · Exploratory Pilot (6 vs 6 texts)",
    url: "https://zenodo.org/records/21976422",
  },
  {
    title:
      "Resolution Sensitivity in Unsupervised Clustering of Peripheral Blood Mononuclear Cells: An Explainable scRNA-seq Pipeline",
    meta: "Zenodo · Aug 2026",
    url: "https://zenodo.org/records/21846393",
  },
  {
    title:
      "Explainable Machine Learning for Gene Expression-Based Leukemia Subtype Classification: A Comparative SHAP Analysis",
    meta: "Zenodo · Jul 2026",
    url: "https://zenodo.org/records/21674942",
  },
  {
    title:
      "Comparative Analysis of Retrofit and Apollo Efficiency in E-commerce Skincare Applications",
    meta: "JPTIIK · Jan 2026 (Apollo: 31% faster, 37% less memory, 18% less CPU)",
    url: "https://j-ptiik.ub.ac.id/index.php/j-ptiik/article/view/15777",
  },
];

interface AboutAndVoiceProps {
  onLogEvidence?: (exhibitId: string, title: string, summary: string) => void;
}

export default function AboutAndVoice({ onLogEvidence }: AboutAndVoiceProps) {
  const [micActive, setMicActive] = useState(false);
  const [bars, setBars] = useState<number[]>(Array(18).fill(18));
  const [credsOpen, setCredsOpen] = useState(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!micActive) return;
    let stream: MediaStream | null = null;
    let ctx: AudioContext | null = null;

    navigator.mediaDevices
      ?.getUserMedia({ audio: true })
      .then((s) => {
        stream = s;
        ctx = new AudioContext();
        const src = ctx.createMediaStreamSource(s);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 64;
        src.connect(analyser);
        const data = new Uint8Array(analyser.frequencyBinCount);

        const tick = () => {
          analyser.getByteFrequencyData(data);
          const next = Array.from({ length: 18 }, (_, i) =>
            Math.max(12, Math.min(100, Math.round((data[i] / 255) * 100)))
          );
          setBars(next);
          rafRef.current = requestAnimationFrame(tick);
        };
        tick();
      })
      .catch(() => setMicActive(false));

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      stream?.getTracks().forEach((t) => t.stop());
      ctx?.close().catch(() => {});
    };
  }, [micActive]);

  const pulseDemoBars = () => {
    setBars(
      Array.from({ length: 18 }, () => Math.floor(20 + Math.random() * 75))
    );
    onLogEvidence?.(
      "voice-code",
      "The Voice Behind the Code",
      "Tested interactive speech waveform (5x Champion, 2x 1st Runner-Up)"
    );
  };

  return (
    <section aria-labelledby="about-voice" className="space-y-10">
      {/* The Voice Behind the Code */}
      <div className="exhibit-card rounded-2xl border-2 border-[#0E0E10] bg-[#0E0E10] p-6 text-[#F2EDE3] shadow-[6px_6px_0px_#3B5BFF] sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono-ledger text-xs uppercase tracking-widest text-[#2FBF71]">
              The Voice Behind the Code
            </p>
            <h2
              id="about-voice"
              className="font-display mt-2 text-2xl font-bold sm:text-3xl"
            >
              5 Champion Titles · 2 First Runner-Up Finishes (2018–2023)
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#F2EDE3]/80">
              Speech, translation, and news casting. Three years in the public
              speaking division of Forum Mahasiswa Studi Bahasa Inggris,
              coaching speakers. Mic is strictly optional and never recorded.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setMicActive((m) => !m)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                micActive
                  ? "border-[#FF4B1F] bg-[#FF4B1F] text-[#F2EDE3]"
                  : "border-[#F2EDE3]/30 bg-[#F2EDE3]/10 text-[#F2EDE3] hover:border-[#F2EDE3]"
              }`}
            >
              <Microphone size={15} />
              {micActive ? "Stop Mic" : "Test Live Mic"}
            </button>
            <button
              type="button"
              onClick={pulseDemoBars}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#F2EDE3]/30 px-3.5 py-2 text-xs font-semibold text-[#F2EDE3] hover:border-[#2FBF71]"
            >
              <Waveform size={15} />
              No-Mic Pulse
            </button>
          </div>
        </div>

        <div
          className="mt-6 flex h-20 items-end gap-1.5 rounded-xl border border-[#F2EDE3]/15 bg-[#F2EDE3]/5 p-3"
          aria-hidden="true"
        >
          {bars.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm bg-[#2FBF71] transition-all duration-150"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>

      {/* Case Files (Research) */}
      <div className="space-y-4">
        <h3 className="font-display text-2xl font-bold">Case Files (Research)</h3>
        <div className="grid gap-3 md:grid-cols-2">
          {CASE_FILES.map((file) => (
            <a
              key={file.url}
              href={file.url}
              target="_blank"
              rel="noopener noreferrer"
              className="exhibit-card group flex flex-col justify-between rounded-xl border-2 border-[#0E0E10] bg-white/70 p-4 transition hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#0E0E10]"
            >
              <div>
                <div className="flex items-center justify-between font-mono-ledger text-xs text-[#3B5BFF]">
                  <span className="inline-flex items-center gap-1">
                    <FileText size={14} />
                    {file.meta}
                  </span>
                  <ArrowSquareOut size={14} />
                </div>
                <p className="mt-2 text-sm font-bold leading-snug text-[#0E0E10] group-hover:text-[#FF4B1F]">
                  {file.title}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Credentials Appendix (Collapsed) */}
      <div className="rounded-xl border-2 border-[#0E0E10] bg-white/60">
        <button
          type="button"
          onClick={() => setCredsOpen((o) => !o)}
          aria-expanded={credsOpen}
          className="flex w-full items-center justify-between px-5 py-3.5 text-left font-mono-ledger text-xs font-semibold uppercase tracking-wider"
        >
          <span>Appendix: Credentials &amp; Certifications</span>
          <CaretDown
            size={16}
            className={`transition-transform ${credsOpen ? "rotate-180" : ""}`}
          />
        </button>
        {credsOpen && (
          <div className="border-t border-[#0E0E10]/15 px-5 py-4 text-sm text-[#0E0E10]/85">
            <ul className="list-disc space-y-1 pl-5">
              <li>Duolingo English Test</li>
              <li>
                10 Dicoding Certificates (Android, Kotlin, Machine Learning,
                SOLID, Git, and more)
              </li>
              <li>IBM Data Science &amp; Tools for Data Science</li>
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
