"use client";

import Link from "next/link";
import { ArrowRight, Archive, ShieldAlert } from "lucide-react";
import { useEffect, useState } from "react";

const STORAGE_KEY = "sky_archive_spoiler_consent";

export function hasSpoilerConsent(): boolean {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(STORAGE_KEY) === "1";
}

export function SpoilerGate() {
  const [acknowledged, setAcknowledged] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (sessionStorage.getItem(STORAGE_KEY) === "1") setAcknowledged(true);
  }, []);

  const consent = () => {
    sessionStorage.setItem(STORAGE_KEY, "1");
    setAcknowledged(true);
  };

  if (!mounted || acknowledged) return null;

  return (
    <div className="spoiler-gate" role="dialog" aria-modal="true" aria-label="Spoiler gate">
      <div className="spoiler-gate-card">
        <ShieldAlert size={24} aria-hidden="true" />
        <p className="spoiler-gate-kicker">Spoiler Archive</p>
        <h2>素晴らしき日々</h2>
        <p>この先は核心部分に触れます。</p>
        <p className="spoiler-gate-note">death / pressure / 7.20</p>
        <div className="spoiler-gate-actions">
          <button type="button" className="sky-button" onClick={consent}>
            <span>はじめる</span>
            <ArrowRight size={17} aria-hidden="true" />
          </button>
          <Link href="/archive/takashima" className="sky-button sky-button-ghost" onClick={consent} prefetch={false}>
            <Archive size={16} aria-hidden="true" />
            <span>22:44</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
