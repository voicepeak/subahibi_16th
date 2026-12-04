import Link from "next/link";
import { ArrowRight, Archive } from "lucide-react";
import { VideoHero } from "@/components/cinematic/VideoHero";
import { MediaOverlay } from "@/components/cinematic/MediaOverlay";
import { videoAssets } from "@/content/videos";

export default function LandingPage() {
  const video = videoAssets[0];

  return (
    <main className="landing-page">
      <VideoHero
        video={video}
        fallbackImage="/assets/bg/bg1015a-poster.webp"
        overlay={
          <MediaOverlay
            className="landing-main-overlay"
            chapter="2010"
            date="2026"
            status="Wonderful Everyday"
            headline="SubaHibi 16th"
            subtitle="素晴らしき日々 / 不連続存在"
            tone="bright"
            cta={
              <>
                <div className="media-driven-cta-row">
                  <Link href="/journey" className="sky-button" prefetch={false}>
                    <span>はじめる</span>
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                <Link href="/archive/takashima" className="sky-button sky-button-ghost" prefetch={false}>
                  <Archive size={16} aria-hidden="true" />
                  <span>22:44</span>
                  </Link>
                </div>
                <p className="landing-warning-media">Spoiler Archive</p>
                <p className="landing-after-media">幸福に生きよ。</p>
              </>
            }
          />
        }
      />
    </main>
  );
}
