import { selectedCGAssets, type CGAsset } from "@/content/cg";

export type JourneyGalleryTone = "sky" | "characters" | "takashima" | "signal" | "after";

export type JourneyFilmClip = {
  id: string;
  title: string;
  kicker: string;
  src: string;
  poster: string;
  tone: JourneyGalleryTone;
  caption: string;
};

export type JourneyCGSection = {
  id: string;
  chapter: string;
  kicker: string;
  title: string;
  subtitle: string;
  note: string;
  tone: JourneyGalleryTone;
  accent: string;
  images: CGAsset[];
};

const selectedById = new Map(selectedCGAssets.map((cg) => [cg.id, cg]));

function pickCGs(ids: string[]): CGAsset[] {
  return ids.map((id) => selectedById.get(id)).filter((cg): cg is CGAsset => Boolean(cg));
}

export const journeyFilmClips: Record<"opening" | "signal" | "ending" | "after", JourneyFilmClip> = {
  opening: {
    id: "film-opening",
    title: "Opening Movie",
    kicker: "OP / roof signal",
    src: "/assets/video/journey-op-cut.mp4",
    poster: "/assets/video/journey-op-cut-poster.webp",
    tone: "sky",
    caption: "街景、天空与屋顶被压缩成进入旅程前的第一段胶片。",
  },
  signal: {
    id: "film-signal",
    title: "Signal Ending Fragment",
    kicker: "ED / dislocation",
    src: "/assets/video/journey-signal-cars.mp4",
    poster: "/assets/video/journey-signal-cars-poster.webp",
    tone: "signal",
    caption: "片尾影像作为异常章节的断层，而不是完整播放的附属品。",
  },
  ending: {
    id: "film-ending",
    title: "Hill Ending",
    kicker: "ED / sunflower field",
    src: "/assets/video/journey-ending-hill.mp4",
    poster: "/assets/video/journey-ending-hill-poster.webp",
    tone: "after",
    caption: "向日葵与名单收束到终幕，放在 CG 之后作为余韵。",
  },
  after: {
    id: "film-after",
    title: "Air Ending",
    kicker: "ED / credits",
    src: "/assets/video/journey-after-air.mp4",
    poster: "/assets/video/journey-after-air-poster.webp",
    tone: "after",
    caption: "白底人物与片尾名单作为后日谈区块的安静附片。",
  },
};

export const journeyCGSections: JourneyCGSection[] = [
  {
    id: "journey-sky",
    chapter: "01",
    kicker: "roof / blue",
    title: "The End Sky",
    subtitle: "从屋顶、风、向日葵开始，把天空作为第一条叙事线。",
    note: "这些画面适合作为进入作品世界的明亮入口。",
    tone: "sky",
    accent: "#1f8fd1",
    images: pickCGs([
      "selected-ev0001",
      "selected-ev0008a",
      "selected-ev0009",
      "selected-ev3005a",
      "selected-ev2001b",
    ]),
  },
  {
    id: "journey-characters",
    chapter: "02",
    kicker: "relationships / classroom",
    title: "Down the Rabbit-Hole",
    subtitle: "人物关系不再只靠文字说明，而是用合照、对峙和姿态推进。",
    note: "这一段把精选 CG 从跑马灯里拿出来，作为章节主体。",
    tone: "characters",
    accent: "#b85c78",
    images: pickCGs([
      "selected-ev3002a",
      "selected-ev5001b",
      "selected-ev5006c",
      "selected-ev5009a",
      "selected-ev5004l",
      "selected-ev5002b",
    ]),
  },
  {
    id: "journey-takashima",
    chapter: "03",
    kicker: "takashima / mirror",
    title: "Looking-glass",
    subtitle: "柘榴相关 CG 独立成章，让压迫感和幻想感有完整空间。",
    note: "这里承接 Takashima Mail，但不再被手机界面限制。",
    tone: "takashima",
    accent: "#6b5fa7",
    images: pickCGs([
      "selected-ev1002a",
      "selected-ev1003a",
      "selected-ev1004a",
      "selected-ev1005a",
      "selected-ev1006c",
      "selected-ev1007a",
      "selected-ev1011",
    ]),
  },
  {
    id: "journey-signal",
    chapter: "04",
    kicker: "7.20 / noise",
    title: "Jabberwocky",
    subtitle: "暗色 CG 与片尾碎片一起构成信号断裂，而不是单张电波图。",
    note: "这章可以更强烈，承担 Journey 中段的视觉转折。",
    tone: "signal",
    accent: "#d44c4c",
    images: pickCGs([
      "selected-ev0003a",
      "selected-ev0005a",
      "selected-ev0007",
      "selected-ev6003b",
      "selected-ev6009b",
      "selected-ev7005a",
    ]),
  },
  {
    id: "journey-after",
    chapter: "05",
    kicker: "wonderful everyday",
    title: "Wonderful Everyday",
    subtitle: "结尾不只靠一张图收束，而是用拥抱、相握和白光把情绪落下。",
    note: "这段保留温柔感，后面接 Ending Theater。",
    tone: "after",
    accent: "#f1d36b",
    images: pickCGs([
      "selected-ev0010",
      "selected-ev0013i",
      "selected-ev0015a",
      "selected-afterend-03",
      "selected-ev0008a",
    ]),
  },
];
