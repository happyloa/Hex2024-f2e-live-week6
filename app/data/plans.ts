export type Billing = "yearly" | "monthly";

export interface Plan {
  id: string;
  name: string;
  /** 各繳費方式換算成每月的價格；yearly 為設計稿數字，monthly 為示範價格 */
  price: Record<Billing, number>;
  /** 劃掉的原價 */
  originalPrice?: Record<Billing, number>;
  features: string[];
  /** 只有手機版設計稿列出的項目 */
  mobileFeatures?: string[];
  highlighted?: boolean;
}

export const billingOptions: { id: Billing; label: string }[] = [
  { id: "yearly", label: "年繳" },
  { id: "monthly", label: "月繳" },
];

const baseFeatures = ["每月最新文章無限閱讀", "專屬會員限定內容", "定期電子報"];

export const plans: [Plan, ...Plan[]] = [
  {
    id: "light",
    name: "輕量型",
    price: { yearly: 99, monthly: 129 },
    features: baseFeatures,
  },
  {
    id: "explorer",
    name: "玩咖型",
    price: { yearly: 159, monthly: 199 },
    features: [...baseFeatures, "年度精選禮物"],
    mobileFeatures: ["24/7 優先客戶服務"],
  },
  {
    id: "family",
    name: "家庭型",
    price: { yearly: 599, monthly: 749 },
    originalPrice: { yearly: 899, monthly: 1069 },
    features: [
      ...baseFeatures,
      "年度精選禮物",
      "24/7 優先客戶服務",
      "為每個成員量身打造專屬行程",
      "最多 5 個家庭成員共享",
    ],
    highlighted: true,
  },
];

export const formatPrice = (value: number) =>
  `NT ${value.toLocaleString("en-US")}`;

/** 由網址參數還原訂單；參數不合法時退回設計稿的「輕量型／年繳」 */
export function resolveOrder(planId: unknown, billingId: unknown) {
  const plan = plans.find((item) => item.id === planId) ?? plans[0];
  const billing: Billing = billingId === "monthly" ? "monthly" : "yearly";
  return {
    plan,
    billing,
    billingLabel: billing === "yearly" ? "年繳" : "月繳",
    total: plan.price[billing] * (billing === "yearly" ? 12 : 1),
    startDate: "2024 / 5 / 1",
    endDate: billing === "yearly" ? "2025 / 5 / 1" : "2024 / 6 / 1",
    query: { plan: plan.id, billing },
  };
}
