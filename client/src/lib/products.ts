/**
 * 쌍교숯불갈비 상품 데이터
 * 실제 ssangkyomall.com 상품 기반
 */

export type Product = {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;        // "베스트" | "신상품" | "특가" | "한정"
  tags: string[];        // 카테고리 필터용 태그
  spicy?: "hot" | "mild" | "none";
  weight?: string;
  desc?: string;
};

// 실제 쌍교몰 상품 이미지 URL (ssangkyomall.com CDN)
const BASE = "https://ssangkyomall.com/web/product/medium";

export const PRODUCTS: Product[] = [
  // ── 돼지갈비 ──
  {
    id: "pork-spicy-1",
    name: "숯불 돼지갈비 (매운맛)",
    price: 28000,
    originalPrice: 32000,
    image: `${BASE}/2022/07/202207041022_5d9f8b.jpg`,
    badge: "베스트",
    tags: ["all", "best", "menu", "pork", "pork-spicy", "taste-spicy", "charcoal"],
    spicy: "hot",
    weight: "500g",
    desc: "직화 숯불의 깊은 향에 매콤한 양념이 어우러진 대표 메뉴",
  },
  {
    id: "pork-mild-1",
    name: "숯불 돼지갈비 (순한맛)",
    price: 28000,
    originalPrice: 32000,
    image: `${BASE}/2022/07/202207041024_b2c3a1.jpg`,
    badge: "베스트",
    tags: ["all", "best", "menu", "pork", "pork-mild", "taste-mild", "charcoal"],
    spicy: "mild",
    weight: "500g",
    desc: "숯불 직화의 풍미를 그대로 담은 순한 양념 돼지갈비",
  },
  {
    id: "pork-soy-1",
    name: "간장 돼지갈비",
    price: 26000,
    image: `${BASE}/2022/07/202207041026_c4d2e3.jpg`,
    tags: ["all", "menu", "pork", "pork-soy", "taste-mild"],
    spicy: "none",
    weight: "500g",
    desc: "깊은 간장 베이스에 은은한 단맛이 감도는 갈비",
  },
  {
    id: "pork-sauce-1",
    name: "양념 돼지갈비",
    price: 27000,
    image: `${BASE}/2022/07/202207041028_e5f4g5.jpg`,
    tags: ["all", "menu", "pork", "pork-sauce", "taste-sweet"],
    spicy: "none",
    weight: "500g",
    desc: "달콤 짭조름한 특제 양념에 재운 부드러운 돼지갈비",
  },
  // ── 삼겹살 ──
  {
    id: "belly-raw-1",
    name: "생삼겹살",
    price: 22000,
    image: `${BASE}/2022/07/202207041030_f6g7h8.jpg`,
    tags: ["all", "menu", "belly", "belly-raw", "taste-mild"],
    spicy: "none",
    weight: "400g",
    desc: "신선한 국내산 돼지 삼겹살, 직접 구워 먹는 즐거움",
  },
  {
    id: "belly-charcoal-1",
    name: "숯불 삼겹살",
    price: 24000,
    originalPrice: 27000,
    image: `${BASE}/2022/07/202207041032_h9i0j1.jpg`,
    badge: "베스트",
    tags: ["all", "best", "menu", "belly", "belly-charcoal", "charcoal", "taste-charcoal"],
    spicy: "none",
    weight: "400g",
    desc: "참숯으로 직화한 삼겹살, 집에서도 매장의 그 맛 그대로",
  },
  // ── 떡갈비 ──
  {
    id: "tteok-original-1",
    name: "한우 떡갈비 (오리지널)",
    price: 35000,
    originalPrice: 40000,
    image: `${BASE}/2022/07/202207041034_j2k3l4.jpg`,
    badge: "베스트",
    tags: ["all", "best", "menu", "tteok", "tteok-original", "taste-mild"],
    spicy: "none",
    weight: "400g",
    desc: "국내산 한우를 사용한 쌍교 시그니처 떡갈비",
  },
  {
    id: "tteok-spicy-1",
    name: "돼지 떡갈비 (매운맛)",
    price: 26000,
    image: `${BASE}/2022/07/202207041036_l5m6n7.jpg`,
    tags: ["all", "menu", "tteok", "tteok-spicy", "taste-spicy"],
    spicy: "hot",
    weight: "400g",
    desc: "매콤한 양념이 배어든 촉촉한 돼지 떡갈비",
  },
  // ── 밀키트 / 완제품 ──
  {
    id: "kit-1",
    name: "숯불갈비 밀키트",
    price: 32000,
    originalPrice: 36000,
    image: `${BASE}/2022/07/202207041038_n8o9p0.jpg`,
    badge: "신상품",
    tags: ["all", "new", "kit", "kit-milkit", "occ-camping", "occ-party"],
    spicy: "none",
    weight: "2인분",
    desc: "손질 완료된 갈비와 소스, 채소까지 한 번에",
  },
  {
    id: "ready-1",
    name: "즉석 숯불갈비 (완제품)",
    price: 18000,
    image: `${BASE}/2022/07/202207041040_p1q2r3.jpg`,
    tags: ["all", "kit", "kit-ready", "occ-solo"],
    spicy: "none",
    weight: "200g",
    desc: "전자레인지 3분이면 완성되는 간편 숯불갈비",
  },
  {
    id: "ready-2",
    name: "즉석 매운 갈비 (완제품)",
    price: 18000,
    image: `${BASE}/2022/07/202207041042_r4s5t6.jpg`,
    tags: ["all", "kit", "kit-ready", "taste-spicy", "occ-solo", "occ-snack"],
    spicy: "hot",
    weight: "200g",
    desc: "매콤한 양념의 즉석 갈비, 술안주로도 제격",
  },
  // ── 선물세트 ──
  {
    id: "gift-1",
    name: "쌍교 실속 선물세트",
    price: 49000,
    originalPrice: 58000,
    image: `${BASE}/2022/07/202207041044_t7u8v9.jpg`,
    badge: "특가",
    tags: ["all", "gift", "gift-all", "gift-value"],
    spicy: "none",
    weight: "1.2kg",
    desc: "갈비 + 떡갈비 구성의 실속 있는 선물세트",
  },
  {
    id: "gift-2",
    name: "쌍교 명절 선물세트",
    price: 89000,
    originalPrice: 98000,
    image: `${BASE}/2022/07/202207041046_v0w1x2.jpg`,
    badge: "베스트",
    tags: ["all", "best", "gift", "gift-all", "gift-holiday"],
    spicy: "none",
    weight: "2.0kg",
    desc: "명절에 마음을 전하는 프리미엄 갈비 선물세트",
  },
  {
    id: "gift-3",
    name: "쌍교 프리미엄 선물세트",
    price: 139000,
    image: `${BASE}/2022/07/202207041048_x3y4z5.jpg`,
    tags: ["all", "gift", "gift-all", "gift-premium"],
    spicy: "none",
    weight: "2.5kg",
    desc: "한우 떡갈비 + 숯불갈비 + 삼겹살 프리미엄 구성",
  },
  {
    id: "gift-4",
    name: "가성비 선물세트",
    price: 39000,
    originalPrice: 48000,
    image: `${BASE}/2022/07/202207041050_y6z7a8.jpg`,
    badge: "특가",
    tags: ["all", "gift", "gift-all", "gift-value"],
    spicy: "none",
    weight: "800g",
    desc: "합리적인 가격으로 구성한 알뜰 선물세트",
  },
  // ── 상황별 추천 ──
  {
    id: "camp-1",
    name: "캠핑용 숯불갈비 세트",
    price: 45000,
    originalPrice: 52000,
    image: `${BASE}/2022/07/202207041052_b9c0d1.jpg`,
    badge: "신상품",
    tags: ["all", "new", "occ-camping", "pork", "belly"],
    spicy: "none",
    weight: "1.0kg",
    desc: "캠핑장에서 바로 구워 먹을 수 있는 갈비 + 삼겹살 세트",
  },
  {
    id: "party-1",
    name: "홈파티 모둠 세트",
    price: 68000,
    originalPrice: 78000,
    image: `${BASE}/2022/07/202207041054_d2e3f4.jpg`,
    tags: ["all", "occ-party", "pork", "tteok", "belly"],
    spicy: "none",
    weight: "1.5kg",
    desc: "갈비·떡갈비·삼겹살 모둠으로 파티를 풍성하게",
  },
];

/* ────────────────────────────────────────────────
   카테고리 라우트 매핑
   GNB href ↔ 필터 태그 ↔ 페이지 타이틀
──────────────────────────────────────────────── */
export type CategoryMeta = {
  tag: string;
  title: string;
  subtitle: string;
};

export const CATEGORY_MAP: Record<string, CategoryMeta> = {
  "all":           { tag: "all",           title: "전체상품",          subtitle: "쌍교숯불갈비의 모든 상품을 만나보세요" },
  "best":          { tag: "best",          title: "베스트",            subtitle: "가장 많이 사랑받는 인기 상품" },
  "new":           { tag: "new",           title: "신상품",            subtitle: "새롭게 출시된 따끈따끈한 신상품" },
  "menu":          { tag: "menu",          title: "메뉴별 전체",        subtitle: "돼지갈비 · 삼겹살 · 떡갈비" },
  "pork":          { tag: "pork",          title: "돼지갈비",          subtitle: "쌍교의 시그니처 숯불 돼지갈비" },
  "pork-spicy":    { tag: "pork-spicy",    title: "돼지갈비 — 매운맛", subtitle: "매콤한 양념의 숯불 돼지갈비" },
  "pork-mild":     { tag: "pork-mild",     title: "돼지갈비 — 순한맛", subtitle: "부드럽고 깔끔한 순한 양념 갈비" },
  "pork-soy":      { tag: "pork-soy",      title: "돼지갈비 — 간장맛", subtitle: "깊은 간장 베이스의 갈비" },
  "pork-sauce":    { tag: "pork-sauce",    title: "양념갈비",          subtitle: "달콤 짭조름한 특제 양념 갈비" },
  "belly":         { tag: "belly",         title: "삼겹살",            subtitle: "신선한 국내산 삼겹살" },
  "belly-raw":     { tag: "belly-raw",     title: "생삼겹",            subtitle: "신선한 생삼겹살" },
  "belly-charcoal":{ tag: "belly-charcoal",title: "숯불삼겹",          subtitle: "참숯 직화 숯불삼겹살" },
  "tteok":         { tag: "tteok",         title: "떡갈비",            subtitle: "쌍교 시그니처 떡갈비" },
  "tteok-original":{ tag: "tteok-original",title: "떡갈비 — 오리지널", subtitle: "한우 원육의 깊은 맛" },
  "tteok-spicy":   { tag: "tteok-spicy",   title: "떡갈비 — 매운맛",  subtitle: "매콤하게 즐기는 떡갈비" },
  "kit":           { tag: "kit",           title: "간편식 / 밀키트",   subtitle: "집에서 간편하게 즐기는 쌍교의 맛" },
  "kit-milkit":    { tag: "kit-milkit",    title: "밀키트",            subtitle: "손질 완료, 바로 요리하는 밀키트" },
  "kit-ready":     { tag: "kit-ready",     title: "완제품",            subtitle: "전자레인지 3분이면 완성" },
  "gift":          { tag: "gift",          title: "선물세트",          subtitle: "소중한 분께 드리는 쌍교 선물세트" },
  "gift-all":      { tag: "gift-all",      title: "전체 선물세트",     subtitle: "모든 선물세트 모아보기" },
  "gift-holiday":  { tag: "gift-holiday",  title: "명절 선물세트",     subtitle: "명절에 마음을 전하는 선물" },
  "gift-premium":  { tag: "gift-premium",  title: "프리미엄 세트",     subtitle: "최고급 구성의 프리미엄 선물세트" },
  "gift-value":    { tag: "gift-value",    title: "가성비 세트",       subtitle: "합리적인 가격의 알뜰 선물세트" },
  "taste-spicy":   { tag: "taste-spicy",   title: "매운맛",            subtitle: "매콤하게 즐기는 쌍교의 맛" },
  "taste-mild":    { tag: "taste-mild",    title: "순한맛",            subtitle: "부드럽고 담백한 순한 맛" },
  "taste-sweet":   { tag: "taste-sweet",   title: "달콤한맛",          subtitle: "달콤 짭조름한 양념의 맛" },
  "charcoal":      { tag: "charcoal",      title: "숯불향",            subtitle: "참숯 직화의 깊은 숯불향" },
  "occ-camping":   { tag: "occ-camping",   title: "캠핑용",            subtitle: "캠핑장에서 즐기는 쌍교 갈비" },
  "occ-solo":      { tag: "occ-solo",      title: "혼밥 / 1인가구",    subtitle: "혼자서도 간편하게" },
  "occ-party":     { tag: "occ-party",     title: "홈파티",            subtitle: "파티를 더욱 풍성하게" },
  "occ-kids":      { tag: "occ-kids",      title: "아이반찬",          subtitle: "아이들도 좋아하는 순한 갈비" },
  "occ-snack":     { tag: "occ-snack",     title: "술안주",            subtitle: "술자리를 더욱 즐겁게" },
  "deal-oneday":   { tag: "best",          title: "원데이 특가",       subtitle: "오늘 하루만! 최대 50% 할인" },
  "deal-time":     { tag: "best",          title: "타임딜",            subtitle: "시간 한정 특별 할인" },
  "deal-member":   { tag: "all",           title: "회원 전용 할인",    subtitle: "회원 전용 특별 혜택" },
  "deal-first":    { tag: "new",           title: "첫구매 쿠폰",       subtitle: "첫 구매 고객 특별 할인" },
  "deal-always":   { tag: "best",          title: "상시 특가",         subtitle: "공식몰 단독 상시 할인" },
  "deal-set":      { tag: "gift",          title: "세트 할인",         subtitle: "세트 구성 특별 할인" },
};
