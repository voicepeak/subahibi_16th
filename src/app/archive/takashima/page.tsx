import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MailSimulator } from "@/components/archive/MailSimulator";

export const metadata: Metadata = {
  title: "Takashima Mail",
  description: "高岛短信站内模拟，使用 localStorage 保存解锁状态，不发送真实邮件。",
};

export default function ArchiveTakashimaPage() {
  return (
    <main className="archive-page takashima-page">
      <div className="takashima-static-bg" aria-hidden="true" />
      <section className="takashima-layout">
        <div className="takashima-copy">
          <Link href="/journey#takashima-signal" className="archive-return">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Return to Journey</span>
          </Link>
          <p className="landing-kicker">22:44 / LOST SIGNAL</p>
          <h1>高島ざくろ</h1>
          <p className="takashima-note">subject: 高島さんは間違ってます...</p>
          <div className="takashima-meter" aria-hidden="true">
            <span>MAILS</span>
            <strong>04</strong>
          </div>
        </div>
        <div className="takashima-console">
          <div className="takashima-status-card" aria-hidden="true">
            <span>SIGNAL</span>
            <strong>LOST / FOUND</strong>
          </div>
          <MailSimulator />
        </div>
      </section>
    </main>
  );
}

