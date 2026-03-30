/**
 * 쌍교숯불갈비 — 상품 목록 페이지
 * Design: Ember & Craft — 숯불 골드(#C8A96E) + 매운 레드(#E85C3A)
 * - URL: /shop/:category
 * - 좌측 카테고리 사이드바 + 우측 상품 카드 그리드
 * - 정렬(인기순/신상품순/낮은가격순/높은가격순) 지원
 */
import { useState, useMemo } from "react";
import { useParams, Link } from "wouter";
import { ChevronRight, SlidersHorizontal, X, ArrowUpDown } from "lucide-react";
import { PRODUCTS, CATEGORY_MAP, type Product } from "@/lib/products";

/* ── 사이드바 카테고리 트리 ── */
const SIDE_TREE = [
  {
    label: "전체상품",
    tag: "all",
    children: [
      { label: "베스트", tag: "best" },
      { label: "신상품", tag: "new" },
    ],
  },
  {
    label: "메뉴별",
    tag: "menu",
    children: [
      {
        label: "돼지갈비",
        tag: "pork",
        children: [
          { label: "매운맛", tag: "pork-spicy" },
          { label: "순한맛", tag: "pork-mild" },
          { label: "간장맛", tag: "pork-soy" },
          { label: "양념갈비", tag: "pork-sauce" },
        ],
      },
      {
        label: "삼겹살",
        tag: "belly",
        children: [
          { label: "생삼겹", tag: "belly-raw" },
          { label: "숯불삼겹", tag: "belly-charcoal" },
        ],
      },
      {
        label: "떡갈비",
        tag: "tteok",
        children: [
          { label: "오리지널", tag: "tteok-original" },
          { label: "매운맛", tag: "tteok-spicy" },
        ],
      },
    ],
  },
  {
    label: "간편식 / 밀키트",
    tag: "kit",
    children: [
      { label: "밀키트", tag: "kit-milkit" },
      { label: "완제품", tag: "kit-ready" },
    ],
  },
  {
    label: "선물세트",
    tag: "gift",
    children: [
      { label: "전체 선물세트", tag: "gift-all" },
      { label: "명절 선물세트", tag: "gift-holiday" },
      { label: "프리미엄 세트", tag: "gift-premium" },
      { label: "가성비 세트", tag: "gift-value" },
    ],
  },
  {
    label: "맛 & 취향별",
    tag: "taste-spicy",
    children: [
      { label: "매운맛", tag: "taste-spicy" },
      { label: "순한맛", tag: "taste-mild" },
      { label: "달콤한맛", tag: "taste-sweet" },
      { label: "숯불향", tag: "charcoal" },
    ],
  },
  {
    label: "상황별 추천",
    tag: "occ-camping",
    children: [
      { label: "캠핑용", tag: "occ-camping" },
      { label: "혼밥 / 1인가구", tag: "occ-solo" },
      { label: "홈파티", tag: "occ-party" },
      { label: "아이반찬", tag: "occ-kids" },
      { label: "술안주", tag: "occ-snack" },
    ],
  },
  {
    label: "기획전 / 혜택",
    tag: "deal-oneday",
    children: [
      { label: "원데이 특가", tag: "deal-oneday" },
      { label: "타임딜", tag: "deal-time" },
      { label: "회원 전용 할인", tag: "deal-member" },
      { label: "첫구매 쿠폰", tag: "deal-first" },
      { label: "상시 특가", tag: "deal-always" },
      { label: "세트 할인", tag: "deal-set" },
    ],
  },
];

type SortKey = "popular" | "new" | "price-asc" | "price-desc";

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: "popular",    label: "인기순" },
  { key: "new",        label: "신상품순" },
  { key: "price-asc",  label: "낮은 가격순" },
  { key: "price-desc", label: "높은 가격순" },
];

const BADGE_STYLE: Record<string, string> = {
  "베스트": "bg-[#E85C3A] text-white",
  "신상품": "bg-[#4A90D9] text-white",
  "특가":   "bg-[#C8A96E] text-white",
  "한정":   "bg-[#1A1A1A] text-white",
};

const SPICY_DOT: Record<string, string> = {
  hot:  "bg-[#E85C3A]",
  mild: "bg-[#C8A96E]",
  none: "bg-transparent",
};

/* ── 상품 카드 ── */
function ProductCard({ product }: { product: Product }) {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Link href={`/shop/product/${product.id}`}>
      <div className="group cursor-pointer">
        {/* 이미지 */}
        <div className="relative overflow-hidden rounded-xl bg-[#F5F3EF] aspect-square mb-3">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80";
            }}
          />
          {product.badge && (
            <span className={`absolute top-2.5 left-2.5 text-[10px] font-bold px-2 py-1 rounded-md tracking-wide ${BADGE_STYLE[product.badge] || "bg-[#1A1A1A] text-white"}`}
                  style={{ fontFamily: "'Montserrat', sans-serif" }}>
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="absolute top-2.5 right-2.5 text-[10px] font-bold text-[#E85C3A] bg-white px-1.5 py-0.5 rounded-md"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}>
              -{discount}%
            </span>
          )}
          {/* 호버 오버레이 */}
          <div className="absolute inset-0 bg-[#1A1A1A]/0 group-hover:bg-[#1A1A1A]/10 transition-all duration-300 flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100">
            <span className="bg-[#C8A96E] text-white text-[12px] font-semibold px-5 py-2 rounded-full shadow-lg">
              장바구니 담기
            </span>
          </div>
        </div>

        {/* 정보 */}
        <div>
          <div className="flex items-center gap-1.5 mb-1">
            {product.spicy && product.spicy !== "none" && (
              <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${SPICY_DOT[product.spicy]}`} />
            )}
            {product.weight && (
              <span className="text-[10px] text-[#AAAAAA] tracking-wide"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}>
                {product.weight}
              </span>
            )}
          </div>
          <p className="text-[14px] font-semibold text-[#1A1A1A] leading-snug mb-1.5 line-clamp-2">{product.name}</p>
          {product.desc && (
            <p className="text-[11.5px] text-[#999] leading-relaxed mb-2 line-clamp-1">{product.desc}</p>
          )}
          <div className="flex items-baseline gap-2">
            {product.originalPrice && (
              <span className="text-[12px] text-[#BBBBBB] line-through">
                {product.originalPrice.toLocaleString()}원
              </span>
            )}
            <span className="text-[16px] font-bold text-[#1A1A1A]">
              {product.price.toLocaleString()}
              <span className="text-[13px] font-semibold ml-0.5">원</span>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

/* ── 사이드바 재귀 트리 ── */
type TreeNode = {
  label: string;
  tag: string;
  children?: TreeNode[];
};

function SidebarTree({
  nodes,
  activeTag,
  depth = 0,
}: {
  nodes: TreeNode[];
  activeTag: string;
  depth?: number;
}) {
  const [open, setOpen] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    nodes.forEach((n) => { init[n.tag] = true; });
    return init;
  });

  return (
    <ul className={depth === 0 ? "space-y-0.5" : "mt-0.5 space-y-0.5"}>
      {nodes.map((node) => {
        const isActive = activeTag === node.tag;
        const hasChildren = node.children && node.children.length > 0;
        return (
          <li key={node.tag}>
            <div className={`flex items-center justify-between rounded-lg transition-all duration-150
              ${depth === 0 ? "px-3 py-2.5" : depth === 1 ? "pl-5 pr-3 py-2" : "pl-8 pr-3 py-1.5"}
              ${isActive
                ? "bg-[#FAF7F2] text-[#C8A96E] font-bold"
                : "text-[#444] hover:bg-[#F5F5F5] hover:text-[#1A1A1A]"}
            `}>
              <Link href={`/shop/${node.tag}`} className="flex-1 flex items-center gap-2">
                {isActive && <span className="w-1 h-4 rounded-full bg-[#C8A96E] flex-shrink-0" />}
                <span className={`
                  ${depth === 0 ? "text-[13.5px] font-bold" : depth === 1 ? "text-[13px] font-semibold" : "text-[12.5px]"}
                `}>
                  {node.label}
                </span>
              </Link>
              {hasChildren && (
                <button
                  onClick={() => setOpen((p) => ({ ...p, [node.tag]: !p[node.tag] }))}
                  className="p-0.5 text-[#CCCCCC] hover:text-[#888] transition-colors"
                >
                  <ChevronRight
                    size={13}
                    className={`transition-transform duration-200 ${open[node.tag] ? "rotate-90" : ""}`}
                  />
                </button>
              )}
            </div>
            {hasChildren && open[node.tag] && (
              <SidebarTree nodes={node.children!} activeTag={activeTag} depth={depth + 1} />
            )}
          </li>
        );
      })}
    </ul>
  );
}

/* ── 메인 ShopPage ── */
export default function ShopPage() {
  const params = useParams<{ category: string }>();
  const category = params.category || "all";
  const meta = CATEGORY_MAP[category] || CATEGORY_MAP["all"];

  const [sort, setSort] = useState<SortKey>("popular");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // 필터링
  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => p.tags.includes(meta.tag));
  }, [meta.tag]);

  // 정렬
  const sorted = useMemo(() => {
    const arr = [...filtered];
    if (sort === "new") return arr.sort((a, b) => (b.badge === "신상품" ? 1 : 0) - (a.badge === "신상품" ? 1 : 0));
    if (sort === "price-asc") return arr.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return arr.sort((a, b) => b.price - a.price);
    // popular: 베스트 먼저
    return arr.sort((a, b) => (b.badge === "베스트" ? 1 : 0) - (a.badge === "베스트" ? 1 : 0));
  }, [filtered, sort]);

  return (
    <div className="min-h-screen bg-white">
      {/* ── 페이지 헤더 ── */}
      <div className="bg-[#FAF8F5] border-b border-[#EFEFEF]">
        <div className="container py-8">
          {/* 브레드크럼 */}
          <nav className="flex items-center gap-1.5 text-[11.5px] text-[#AAAAAA] mb-3"
               style={{ fontFamily: "'Montserrat', sans-serif" }}>
            <Link href="/" className="hover:text-[#C8A96E] transition-colors">HOME</Link>
            <ChevronRight size={11} />
            <Link href="/shop/all" className="hover:text-[#C8A96E] transition-colors">SHOP</Link>
            {category !== "all" && (
              <>
                <ChevronRight size={11} />
                <span className="text-[#C8A96E] font-semibold">{meta.title.toUpperCase()}</span>
              </>
            )}
          </nav>
          <h1 className="text-[26px] font-bold text-[#1A1A1A] tracking-tight leading-tight"
              style={{ fontFamily: "'Noto Serif KR', serif" }}>
            {meta.title}
          </h1>
          <p className="text-[13.5px] text-[#888] mt-1">{meta.subtitle}</p>
        </div>
      </div>

      <div className="container py-8">
        <div className="flex gap-8">
          {/* ── 사이드바 (데스크톱) ── */}
          <aside className="hidden lg:block w-52 flex-shrink-0">
            <div className="sticky top-[88px]">
              <div className="mb-4 pb-3 border-b border-[#EFEFEF]">
                <span className="text-[10px] font-bold text-[#AAAAAA] tracking-[0.15em] uppercase"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}>
                  카테고리
                </span>
              </div>
              <SidebarTree nodes={SIDE_TREE} activeTag={category} />
            </div>
          </aside>

          {/* ── 상품 영역 ── */}
          <div className="flex-1 min-w-0">
            {/* 툴바 */}
            <div className="flex items-center justify-between mb-5 pb-4 border-b border-[#F0F0F0]">
              <div className="flex items-center gap-3">
                {/* 모바일 필터 버튼 */}
                <button
                  className="lg:hidden flex items-center gap-1.5 text-[13px] font-semibold text-[#444] border border-[#DDD] rounded-lg px-3 py-2 hover:border-[#C8A96E] hover:text-[#C8A96E] transition-all"
                  onClick={() => setMobileSidebarOpen(true)}
                >
                  <SlidersHorizontal size={14} />
                  카테고리
                </button>
                <span className="text-[13px] text-[#888]">
                  총 <strong className="text-[#1A1A1A]">{sorted.length}</strong>개 상품
                </span>
              </div>
              {/* 정렬 */}
              <div className="flex items-center gap-1">
                <ArrowUpDown size={13} className="text-[#AAAAAA]" />
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortKey)}
                  className="text-[12.5px] text-[#444] border-none outline-none bg-transparent cursor-pointer font-semibold"
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o.key} value={o.key}>{o.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* 상품 그리드 */}
            {sorted.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
                {sorted.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="text-[48px] mb-4">🥩</div>
                <p className="text-[16px] font-semibold text-[#444] mb-2">해당 카테고리의 상품이 없습니다</p>
                <p className="text-[13px] text-[#AAAAAA] mb-6">다른 카테고리를 선택해 보세요</p>
                <Link href="/shop/all">
                  <button className="px-6 py-2.5 bg-[#1A1A1A] text-white text-[13px] font-semibold rounded-lg hover:bg-[#C8A96E] transition-all duration-200">
                    전체 상품 보기
                  </button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── 모바일 사이드바 오버레이 ── */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-[200] flex lg:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="relative w-72 bg-white h-full overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#F0F0F0]">
              <span className="text-[14px] font-bold text-[#1A1A1A]">카테고리</span>
              <button onClick={() => setMobileSidebarOpen(false)} className="text-[#888] hover:text-[#1A1A1A]">
                <X size={20} />
              </button>
            </div>
            <div className="px-3 py-4">
              <SidebarTree
                nodes={SIDE_TREE}
                activeTag={category}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
