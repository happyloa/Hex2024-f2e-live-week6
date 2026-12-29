/** 首頁各區塊的內容；文章一律以 slug 指向 data/articles.ts */

import type { ImageName } from "~/utils/images";

export const featuredSlugs = [
  "private-island-camping",
  "michelin-secret-craft",
  "urban-camping",
  "contemporary-photographers",
  "patagonia-end-of-world",
];

export const promoFeatures = [
  "每月最新文章無限閱讀",
  "專屬會員限定內容",
  "定期電子報",
  "年度精選禮物",
  "24 /7 優先客戶服務",
  "為每個成員量身打造專屬行程",
];

export interface TrendingTab {
  title: string;
  slugs: string[];
  images: ImageName[];
  mobileImage: ImageName;
  tags: string[];
}

export const trendingTabs: TrendingTab[] = [
  {
    title: "酒精路跑地圖",
    slugs: [
      "city-bar-ranking",
      "guest-bartending-may",
      "tainan-old-house-liquor",
    ],
    images: [
      "desktop/home/hots-1",
      "desktop/home/hots-2",
      "desktop/home/hots-3",
      "desktop/home/hots-4",
    ],
    mobileImage: "mobile/home/hots-1",
    tags: ["夜貓行程", "barhopping", "全台酒吧"],
  },
  {
    title: "台北拉麵圖鑑",
    slugs: [
      "taipei-chicken-paitan",
      "ramen-ordering-guide",
      "late-night-ramen",
    ],
    images: [
      "mobile/home/hots-3",
      "desktop/home/articles-2",
      "desktop/home/life-1",
      "desktop/home/theme-8",
    ],
    mobileImage: "mobile/home/hots-3",
    tags: ["雞白湯", "拉麵", "台北美食"],
  },
  {
    title: "海島自由行",
    slugs: [
      "maldives-island-guide",
      "bali-budget-guide",
      "cebu-diving-beginner",
    ],
    images: [
      "mobile/home/hots-4",
      "desktop/home/projects-4",
      "desktop/article/content-1",
      "desktop/article/read-2",
    ],
    mobileImage: "mobile/home/hots-4",
    tags: ["熱帶國家", "海邊", "無敵海景"],
  },
  {
    title: "短天數出國推薦",
    slugs: ["tokyo-72-hours", "bangkok-48-hours", "tokyo-sakura-weekend"],
    images: [
      "mobile/home/hots-5",
      "desktop/home/life-3",
      "desktop/home/banner",
      "desktop/home/theme-1",
    ],
    mobileImage: "mobile/home/hots-5",
    tags: ["說走就走", "出國玩", "東亞"],
  },
  {
    title: "週末露營趣",
    slugs: ["weekend-camping", "urban-camping", "camping-with-pets"],
    images: [
      "mobile/home/hots-2",
      "desktop/home/articles-1",
      "desktop/article/read-3",
      "desktop/article/content-4",
    ],
    mobileImage: "mobile/home/hots-2",
    tags: ["戶外", "露營控", "凹豆"],
  },
];

export const tasteColumns = [
  {
    title: "食",
    image: "home/life-1",
    alt: "淋上糖漿的水果鬆餅",
    tag: "餐桌",
    slugs: [
      "michelin-chef-legends",
      "chengdu-sichuan-flavors",
      "italian-winemaker",
    ],
  },
  {
    title: "藝",
    image: "home/life-2",
    alt: "掛著畫作的白色展間",
    tag: "看展",
    slugs: [
      "fashion-master-aesthetics",
      "contemporary-photographers",
      "medieval-summer-exhibition",
    ],
  },
  {
    title: "旅",
    image: "home/life-3",
    alt: "夕陽下的古塔與城市",
    tag: "出國玩",
    slugs: [
      "patagonia-end-of-world",
      "tokyo-minimal-six-wards",
      "eastern-europe-night-market",
    ],
  },
] as const;

export const proposals = [
  {
    label: "人氣行程",
    slug: "family-camping-checklist",
    image: "desktop/home/projects-1",
  },
  {
    label: "編輯推薦",
    slug: "bedroom-makeover",
    image: "desktop/home/projects-2",
  },
  {
    label: "編輯推薦",
    slug: "mountain-girl-hiking-notes",
    image: "desktop/home/projects-3",
  },
  {
    label: "熱門文章",
    slug: "family-seaside-spots",
    image: "desktop/home/projects-4",
  },
] as const;
