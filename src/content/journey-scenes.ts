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
  archiveHref?: string;
  archiveLabel?: string;
  signal?: string;
};

export const journeyScenes: JourneyScene[] = [
  {
    id: "sky-opening",
    chapter: "Down the Rabbit-Hole",
    title: "終ノ空",
    subtitle: "空の始まりと終焉",
    mood: "bright",
    eyebrow: "the end sky",
    lines: ["世界の限界は……私の限界。", "私たちの頭脳は空よりも広い。"],
    signal: "2012.07.12 15:20",
  },
  {
    id: "character-parade",
    chapter: "It's my own Invention",
    title: "すべては私",
    subtitle: "all are I",
    mood: "strange",
    eyebrow: "all are I",
    lines: ["世界は「私」で出来ている。", "だから、私はあなたを理解できる。"],
    signal: "all are \"I\"",
  },
  {
    id: "takashima-signal",
    chapter: "Looking-glass Insects",
    title: "高島ざくろ",
    subtitle: "22:44",
    mood: "strange",
    eyebrow: "signal lost",
    lines: ["私は人間ではない。", "そして世界は終わる。"],
    archiveHref: "/archive/takashima",
    archiveLabel: "22:44",
    signal: "22:44",
  },
  {
    id: "july-20",
    chapter: "Jabberwocky",
    title: "2012.07.20",
    subtitle: "世界終焉の日",
    mood: "terminal",
    eyebrow: "7/12 → 7/20",
    lines: ["世界は終わる。", "必然的に終わる。"],
    signal: "2012.07.20",
  },
  {
    id: "wonderful-everyday",
    chapter: "Wonderful Everyday",
    title: "Wonderful Everyday",
    subtitle: "幸福に生きよ",
    mood: "after",
    eyebrow: "after the sky",
    lines: ["幸福な日々。", "それは、素晴らしき日々。"],
    archiveHref: "/memories",
    archiveLabel: "Memories",
    signal: "2010 — 2026",
  },
];

export const journeyChapterCGs: Record<string, CGAsset[]> = {};

export const journeyChapterCharacters: Record<string, CharacterAsset[]> = {};
