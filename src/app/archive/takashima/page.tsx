import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MailSimulator } from "@/components/archive/MailSimulator";
import { CGLoopBackdrop } from "@/components/cinematic/CGLoopBackdrop";

export const metadata: Metadata = {
  title: "Takashima Mail",
  description: "Takashima Mail local archive.",
};

export default function ArchiveTakashimaPage() {
  return (
    <main className="archive-page takashima-page">
      <CGLoopBackdrop images={["/assets/phone-cg.png", "/assets/phone-cg2.png", "/assets/bg/bg1015d.png"]} intensity="normal" />
      <section className="takashima-layout">
        <div className="takashima-copy">
          <Link href="/journey#takashima-signal" className="archive-return">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Journey</span>
          </Link>
          <p className="landing-kicker">22:44 / LOST SIGNAL</p>
          <h1>高島ざくろ</h1>
          <p>Takashima Mail / local archive / no delivery.</p>
          <p className="takashima-note">subscription state is stored in this browser.</p>
          <div className="takashima-signal-grid" aria-label="archive state">
            <span><b>04</b> MAILS</span>
            <span><b>22:44</b> ANCHOR</span>
            <span><b>LOCAL</b> ONLY</span>
          </div>
        </div>
        <div className="takashima-device-stage">
          <div className="takashima-device-note" aria-hidden="true">
            <span>SIGNAL</span>
            <strong>LOST / FOUND</strong>
          </div>
          <MailSimulator />
        </div>
      </section>
    </main>
  );
}
