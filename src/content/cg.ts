export type CGAsset = {
  id: string;
  title: string;
  src: string;
  chapter?: "sky" | "characters" | "takashima" | "bulletin" | "july20" | "after";
  tone?: "bright" | "strange" | "archive" | "terminal" | "after";
  characters?: string[];
  tags?: string[];
  priority?: number;
};

export const selectedCGAssets: CGAsset[] = [
  { id: "selected-ev0001", title: "屋顶风中仰望天空", src: "/assets/cg/selected/selected-ev0001.webp", tone: "bright", tags: ["selected", "sky"], priority: 1 },
  { id: "selected-ev0008a", title: "向日葵田奔跑", src: "/assets/cg/selected/selected-ev0008a.webp", tone: "bright", tags: ["selected", "sky"], priority: 1 },
  { id: "selected-ev0009", title: "夕阳合照", src: "/assets/cg/selected/selected-ev0009.webp", chapter: "characters", tone: "bright", tags: ["selected"], priority: 1 },
  { id: "selected-ev3002a", title: "室内校服合照", src: "/assets/cg/selected/selected-ev3002a.webp", chapter: "characters", tone: "bright", tags: ["selected"], priority: 1 },
  { id: "selected-ev3005a", title: "屋顶坐姿", src: "/assets/cg/selected/selected-ev3005a.webp", chapter: "characters", tone: "bright", tags: ["selected"], priority: 1 },
  { id: "selected-ev2001b", title: "蓝天下校服特写", src: "/assets/cg/selected/selected-ev2001b.webp", chapter: "characters", tone: "bright", tags: ["selected"], priority: 1 },
  { id: "selected-ev5001b", title: "校舍前挥手", src: "/assets/cg/selected/selected-ev5001b.webp", chapter: "characters", tone: "bright", tags: ["selected"], priority: 2 },
  { id: "selected-ev5006c", title: "屋顶栏杆", src: "/assets/cg/selected/selected-ev5006c.webp", chapter: "characters", tone: "strange", tags: ["selected"], priority: 2 },
  { id: "selected-ev5009a", title: "屋顶持杖对峙", src: "/assets/cg/selected/selected-ev5009a.webp", chapter: "characters", tone: "strange", tags: ["selected"], priority: 2 },
  { id: "selected-ev5004l", title: "星空挥杖", src: "/assets/cg/selected/selected-ev5004l.webp", chapter: "characters", tone: "strange", tags: ["selected"], priority: 2 },
  { id: "selected-ev5002b", title: "蓝色楼道坐姿", src: "/assets/cg/selected/selected-ev5002b.webp", chapter: "characters", tone: "strange", tags: ["selected"], priority: 2 },
  { id: "selected-ev1002a", title: "校服坐姿与制服人物", src: "/assets/cg/selected/selected-ev1002a.webp", chapter: "takashima", tone: "strange", tags: ["selected"], priority: 2 },
  { id: "selected-ev1003a", title: "水边白裙", src: "/assets/cg/selected/selected-ev1003a.webp", chapter: "takashima", tone: "strange", tags: ["selected"], priority: 2 },
  { id: "selected-ev1004a", title: "夜间压迫", src: "/assets/cg/selected/selected-ev1004a.webp", chapter: "takashima", tone: "strange", tags: ["selected"], priority: 2 },
  { id: "selected-ev1005a", title: "床上校服特写", src: "/assets/cg/selected/selected-ev1005a.webp", chapter: "takashima", tone: "strange", tags: ["selected"], priority: 2 },
  { id: "selected-ev1006c", title: "列车窗边幻想", src: "/assets/cg/selected/selected-ev1006c.webp", chapter: "takashima", tone: "strange", tags: ["selected"], priority: 2 },
  { id: "selected-ev1007a", title: "白光特写", src: "/assets/cg/selected/selected-ev1007a.webp", chapter: "takashima", tone: "strange", tags: ["selected"], priority: 2 },
  { id: "selected-ev1011", title: "走廊事件", src: "/assets/cg/selected/selected-ev1011.webp", chapter: "takashima", tone: "strange", tags: ["selected"], priority: 2 },
  { id: "selected-ev0003a", title: "教室俯视", src: "/assets/cg/selected/selected-ev0003a.webp", chapter: "july20", tone: "terminal", tags: ["selected"], priority: 4 },
  { id: "selected-ev0005a", title: "校服特写", src: "/assets/cg/selected/selected-ev0005a.webp", chapter: "july20", tone: "terminal", tags: ["selected"], priority: 4 },
  { id: "selected-ev0007", title: "阴暗校服特写", src: "/assets/cg/selected/selected-ev0007.webp", chapter: "july20", tone: "terminal", tags: ["selected"], priority: 4 },
  { id: "selected-ev6003b", title: "夜空仰视", src: "/assets/cg/selected/selected-ev6003b.webp", chapter: "july20", tone: "terminal", tags: ["selected"], priority: 4 },
  { id: "selected-ev6009b", title: "屋顶读书", src: "/assets/cg/selected/selected-ev6009b.webp", chapter: "july20", tone: "terminal", tags: ["selected"], priority: 4 },
  { id: "selected-ev7005a", title: "由岐与皆守屋顶坐着", src: "/assets/cg/selected/selected-ev7005a.webp", chapter: "july20", tone: "terminal", tags: ["selected"], priority: 4 },
  { id: "selected-ev0010", title: "夜晚楼前两人相拥", src: "/assets/cg/selected/selected-ev0010.webp", chapter: "after", tone: "after", tags: ["selected"], priority: 5 },
  { id: "selected-ev0013i", title: "明亮室内", src: "/assets/cg/selected/selected-ev0013i.webp", chapter: "after", tone: "after", tags: ["selected"], priority: 5 },
  { id: "selected-ev0015a", title: "双手相握", src: "/assets/cg/selected/selected-ev0015a.webp", chapter: "after", tone: "after", tags: ["selected"], priority: 5 },
  { id: "selected-afterend-03", title: "后日谈白光", src: "/assets/cg/selected/selected-afterend-03.webp", chapter: "after", tone: "after", tags: ["selected"], priority: 5 },
];

export const cgAssets: CGAsset[] = [
  ...selectedCGAssets,
  { id: "ev0008b", title: "起始记忆", src: "/assets/cg/main/ev0008b.png", tone: "bright", priority: 1 },
  { id: "ev0009", title: "楼顶天空", src: "/assets/cg/main/ev0009.png", tone: "bright", priority: 1 },
  { id: "ev4001a", title: "人物之章", src: "/assets/cg/main/ev4001a.png", chapter: "characters", tone: "strange", priority: 2 },
  { id: "ev4006a", title: "凝视", src: "/assets/cg/main/ev4006a.png", chapter: "characters", tone: "strange", priority: 2 },
  { id: "ev6005", title: "揭示板扩散", src: "/assets/cg/main/ev6005.png", chapter: "bulletin", tone: "archive", tags: ["bbs"], priority: 3 },
  { id: "ev7001", title: "偏在转生", src: "/assets/cg/main/ev7001.png", chapter: "july20", tone: "terminal", priority: 4 },
  { id: "ev7010", title: "7月20日", src: "/assets/cg/main/ev7010.png", chapter: "july20", tone: "terminal", priority: 4 },
  { id: "ev8011a", title: "向日葵坡道", src: "/assets/cg/main/ev8011a.png", chapter: "after", tone: "after", priority: 5 },
  { id: "ev8017", title: "结尾记忆", src: "/assets/cg/main/ev8017.png", chapter: "after", tone: "after", priority: 5 },
  { id: "ev8018", title: "余韵", src: "/assets/cg/main/ev8018.png", chapter: "after", tone: "after", priority: 5 },
  { id: "sp0001h", title: "电波信号一", src: "/assets/denpa/sp0001h.png", chapter: "july20", tone: "terminal", tags: ["glitch"], priority: 4 },
  { id: "sp0003a", title: "电波信号二", src: "/assets/denpa/sp0003a.png", chapter: "july20", tone: "terminal", tags: ["glitch"], priority: 4 },
  { id: "sp0003c", title: "电波信号三", src: "/assets/denpa/sp0003c.png", chapter: "july20", tone: "terminal", tags: ["glitch"], priority: 4 },
  { id: "sp0007a", title: "信号干扰四", src: "/assets/denpa/sp0007a.png", chapter: "july20", tone: "terminal", tags: ["glitch"], priority: 4 },
  { id: "sp0008a", title: "信号干扰五", src: "/assets/denpa/sp0008a.png", chapter: "july20", tone: "terminal", tags: ["glitch"], priority: 4 },
  { id: "sp0008g", title: "信号干扰六", src: "/assets/denpa/sp0008g.png", chapter: "july20", tone: "terminal", tags: ["glitch"], priority: 4 },
  { id: "sp0012a", title: "电波干扰七", src: "/assets/denpa/sp0012a.png", chapter: "july20", tone: "terminal", tags: ["glitch"], priority: 4 },
  { id: "sp0035a", title: "电波干扰八", src: "/assets/denpa/sp0035a.png", chapter: "july20", tone: "terminal", tags: ["glitch"], priority: 4 },
  { id: "sp0040a", title: "电波干扰九", src: "/assets/denpa/sp0040a.png", chapter: "july20", tone: "terminal", tags: ["glitch"], priority: 4 },
  { id: "sp0048i", title: "电波干扰十", src: "/assets/denpa/sp0048i.png", chapter: "july20", tone: "terminal", tags: ["glitch"], priority: 4 },
  { id: "sp0062", title: "电波干扰十一", src: "/assets/denpa/sp0062.png", chapter: "july20", tone: "terminal", tags: ["glitch"], priority: 4 },
  { id: "sp0084a", title: "电波干扰十二", src: "/assets/denpa/sp0084a.png", chapter: "july20", tone: "terminal", tags: ["glitch"], priority: 4 },
  { id: "sp0084b", title: "电波干扰十三", src: "/assets/denpa/sp0084b.png", chapter: "july20", tone: "terminal", tags: ["glitch"], priority: 4 },
  { id: "ev0001", title: "故事之始", src: "/assets/story/ev0001.png", tone: "bright", priority: 1 },
  { id: "ev0008a", title: "天空片段", src: "/assets/story/ev0008a.png", tone: "bright", priority: 1 },
  { id: "ev8005a", title: "终之空一幕", src: "/assets/story/ev8005a.png", chapter: "july20", tone: "terminal", tags: ["tsui"], priority: 4 },
  { id: "ev8005j", title: "终之空二幕", src: "/assets/story/ev8005j.png", chapter: "july20", tone: "terminal", tags: ["tsui"], priority: 4 },
  { id: "ev8005k", title: "终之空三幕", src: "/assets/story/ev8005k.png", chapter: "july20", tone: "terminal", tags: ["tsui"], priority: 4 },
  { id: "ev8015", title: "回到日常", src: "/assets/story/ev8015.png", chapter: "after", tone: "after", priority: 5 },
];

export function getCGsByChapter(chapter: CGAsset["chapter"]): CGAsset[] {
  return cgAssets.filter((cg) => cg.chapter === chapter);
}

export function getCGsByTone(tone: CGAsset["tone"]): CGAsset[] {
  return cgAssets.filter((cg) => cg.tone === tone);
}

export function getCGsByTag(tag: string): CGAsset[] {
  return cgAssets.filter((cg) => cg.tags?.includes(tag));
}
