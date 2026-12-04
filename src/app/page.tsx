import Link from "next/link";
import { ArrowRight, Archive } from "lucide-react";
import { VideoHero } from "@/components/cinematic/VideoHero";
import { MediaOverlay } from "@/components/cinematic/MediaOverlay";
import { AnniversaryCountdown } from "@/components/AnniversaryCountdown";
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
            chapter="2010"
            date="2026"
            status="Wonderful Everyday"
            headline="素晴らしき日々"
            subtitle="16th Anniversary Archive"
            tone="bright"
            className="landing-media-overlay"
            cta={
              <>
                <AnniversaryCountdown />
                <div className="media-driven-cta-row">
                  <Link href="/journey" className="sky-button" prefetch={false}>
                    <span>Journey</span>
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                  <Link href="/archive/takashima" className="sky-button sky-button-ghost" prefetch={false}>
                    <Archive size={16} aria-hidden="true" />
                    <span>Takashima Mail</span>
                  </Link>
                </div>
                <p className="landing-warning-media">spoiler archive / 7.20</p>
                <p className="landing-after-media">sky / mail / character parade / wonderful everyday</p>
              </>
            }
          />
        }
      />
    </main>
  );
}
