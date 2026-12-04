import type { CGAsset } from "@/content/cg";
import type { CharacterAsset } from "@/content/characters";

export type JourneyScene = {
  id: string;
  chapter: string;
  title: string;
  subtitle: string;
  mood: "bright" | "strange" | "terminal" | "after";
  eyebrow: string;
  lines: string[];
  visual: {
    image: string;
    backdrop: string;
    caption: string;
    align: "left" | "right" | "center";
    accent: string;
  };
  archiveHref?: string;
  archiveLabel?: string;
  signal?: string;
};

export const journeyScenes: JourneyScene[] = [
  {
    id: "sky-opening",
    chapter: "01",
    title: "終ノ空",
    subtitle: "The End Sky",
    mood: "bright",
    eyebrow: "7.12 / roof",
    lines: ["世界の限界は……私の限界。", "私たちの頭脳は空よりも広い。"],
    visual: {
      image: "/assets/bg/bg1015a-poster.webp",
      backdrop: "/assets/bg/bg1015a-poster.webp",
      caption: "bg1015a",
      align: "right",
      accent: "#1f8fd1",
    },
    signal: "2012.07.12 15:20",
  },
  {
    id: "character-parade",
    chapter: "02",
    title: "Down the Rabbit-Hole",
    subtitle: "It's my own Invention",
    mood: "strange",
    eyebrow: "characters",
    lines: ["世界は「私」で出来ている。", "だから、私はあなたを理解できる。"],
    visual: {
      image: "/assets/cg/main/ev0008b.png",
      backdrop: "/assets/phone-cg.png",
      caption: "ev0008b",
      align: "left",
      accent: "#b85c78",
    },
    signal: "all are I",
  },
  {
    id: "takashima-signal",
    chapter: "03",
    title: "高島ざくろ",
    subtitle: "Takashima Mail",
    mood: "strange",
    eyebrow: "22:44 / signal lost",
    lines: ["私は人間ではない。", "そして世界は終わる。"],
    visual: {
      image: "/assets/phone-cg2.png",
      backdrop: "/assets/phone-cg.png",
      caption: "mail log",
      align: "right",
      accent: "#7cffb2",
    },
    archiveHref: "/archive/takashima",
    archiveLabel: "Takashima Mail",
    signal: "22:44",
  },
  {
    id: "july-20",
    chapter: "04",
    title: "Jabberwocky",
    subtitle: "7月20日",
    mood: "terminal",
    eyebrow: "7.20",
    lines: ["世界は終わる。", "必然的に終わる。"],
    visual: {
      image: "/assets/denpa/sp0001h.png",
      backdrop: "/assets/denpa/sp0008g.png",
      caption: "sp0001h",
      align: "center",
      accent: "#d44c4c",
    },
    signal: "2012.07.20",
  },
  {
    id: "wonderful-everyday",
    chapter: "05",
    title: "Wonderful Everyday",
    subtitle: "素晴らしき日々",
    mood: "after",
    eyebrow: "after",
    lines: ["幸福な日々。", "それは、素晴らしき日々。"],
    visual: {
      image: "/assets/cg/main/ev8018.png",
      backdrop: "/assets/bg/bg1015d.png",
      caption: "ev8018",
      align: "left",
      accent: "#f1d36b",
    },
    archiveHref: "/memories",
    archiveLabel: "Memories",
    signal: "2010 - 2026",
  },
];

export const journeyChapterCGs: Record<string, CGAsset[]> = {};

export const journeyChapterCharacters: Record<string, CharacterAsset[]> = {};
