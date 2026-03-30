/**
 * 쌍교숯불갈비 GNB (Global Navigation Bar)
 * Design: Ember & Craft — 숯불 골드(#C8A96E) + 매운 레드(#E85C3A)
 * 이모지 없음. 영문 서브레이블 + 한글 타이틀 조합으로 품격 있는 타이포그래피 구성.
 * 쇼핑 메가 드롭다운: 전체상품(베스트·신상품 포함) / 메뉴별 / 간편식·밀키트 / 선물세트 / 맛&취향별 / 상황별추천 / 기획전·혜택
 */
import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import { ShoppingBag, Search, Heart, User, Menu, X, ChevronDown, ChevronRight } from "lucide-react";

const STORES = [
  { name: "담양본점", href: "#store-1" },
  { name: "광주송정점", href: "#store-2" },
  { name: "광주노대점", href: "#store-3" },
  { name: "전남광양점", href: "#store-4" },
  { name: "충남아산점", href: "#store-5" },
  { name: "전남순천점", href: "#store-6" },
];

type ShopItem = { label: string; href: string; dot: string };
type ShopGroup = { groupTitle: string; items: ShopItem[] };
type ShopCol = {
  title: string;
  en: string;
  items?: ShopItem[];
  groups?: ShopGroup[];
  isAll?: boolean;
};

const SHOPPING_MEGA: ShopCol[] = [
  {
    title: "전체상품",
    en: "ALL",
    isAll: true,
    items: [
      { label: "전체보기", href: "/shop/all", dot: "all" },
      { label: "베스트", href: "/shop/best", dot: "best" },
      { label: "신상품", href: "/shop/new", dot: "new" },
    ],
  },
  {
    title: "메뉴별",
    en: "BY MENU",
    groups: [
      {
        groupTitle: "돼지갈비",
        items: [
          { label: "매운맛", href: "/shop/pork-spicy", dot: "spicy" },
          { label: "순한맛", href: "/shop/pork-mild", dot: "mild" },
          { label: "간장맛", href: "/shop/pork-soy", dot: "soy" },
          { label: "양념갈비", href: "/shop/pork-sauce", dot: "sauce" },
        ],
      },
      {
        groupTitle: "삼겹살",
        items: [
          { label: "생삼겹", href: "/shop/belly-raw", dot: "mild" },
          { label: "숯불삼겹", href: "/shop/belly-charcoal", dot: "charcoal" },
        ],
      },
      {
        groupTitle: "떡갈비",
        items: [
          { label: "오리지널", href: "/shop/tteok-original", dot: "mild" },
          { label: "매운맛", href: "/shop/tteok-spicy", dot: "spicy" },
        ],
      },
    ],
  },
  {
    title: "간편식 / 밀키트",
    en: "MEAL KIT",
    items: [
      { label: "밀키트", href: "/shop/kit-milkit", dot: "kit" },
      { label: "완제품", href: "/shop/kit-ready", dot: "kit" },
    ],
  },
  {
    title: "선물세트",
    en: "GIFT SET",
    items: [
      { label: "전체 선물세트", href: "/shop/gift-all", dot: "set" },
      { label: "명절 선물세트", href: "/shop/gift-holiday", dot: "set" },
      { label: "프리미엄 세트", href: "/shop/gift-premium", dot: "set" },
      { label: "가성비 세트", href: "/shop/gift-value", dot: "set" },
    ],
  },
  {
    title: "맛 & 취향별",
    en: "BY TASTE",
    items: [
      { label: "매운맛", href: "/shop/taste-spicy", dot: "spicy" },
      { label: "순한맛", href: "/shop/taste-mild", dot: "mild" },
      { label: "달콤한맛", href: "/shop/taste-sweet", dot: "sweet" },
      { label: "숯불향", href: "/shop/charcoal", dot: "charcoal" },
    ],
  },
  {
    title: "상황별 추천",
    en: "BY OCCASION",
    items: [
      { label: "캠핑용", href: "/shop/occ-camping", dot: "green" },
      { label: "혼밥 / 1인가구", href: "/shop/occ-solo", dot: "green" },
      { label: "홈파티", href: "/shop/occ-party", dot: "green" },
      { label: "아이반찬", href: "/shop/occ-kids", dot: "green" },
      { label: "술안주", href: "/shop/occ-snack", dot: "green" },
    ],
  },
  {
    title: "기획전 / 혜택",
    en: "DEALS",
    groups: [
      {
        groupTitle: "이달의 특가",
        items: [
          { label: "원데이 특가 [50%]", href: "/shop/deal-oneday", dot: "spicy" },
          { label: "타임딜", href: "/shop/deal-time", dot: "spicy" },
        ],
      },
      {
        groupTitle: "회원 혜택",
        items: [
          { label: "회원 전용 할인", href: "/shop/deal-member", dot: "new" },
          { label: "첫구매 쿠폰", href: "/shop/deal-first", dot: "new" },
        ],
      },
      {
        groupTitle: "공식몰 스페셜",
        items: [
          { label: "상시 특가", href: "/shop/deal-always", dot: "best" },
          { label: "세트 할인", href: "/shop/deal-set", dot: "best" },
        ],
      },
    ],
  },
];

const DOT_COLORS: Record<string, string> = {
  spicy:    "bg-[#E85C3A]",
  mild:     "bg-[#C8A96E]",
  best:     "bg-[#F5A623]",
  new:      "bg-[#4A90D9]",
  set:      "bg-[#4A90D9]",
  kit:      "bg-[#7B5EA7]",
  all:      "bg-[#BBBBBB]",
  soy:      "bg-[#8B6914]",
  sauce:    "bg-[#D4730A]",
  charcoal: "bg-[#555555]",
  sweet:    "bg-[#D4A0B0]",
  green:    "bg-[#3BAF6A]",
};

const NAV_ITEMS = [
  {
    label: "브랜드스토리",
    href: "#brand",
    dropdown: [
      { label: "브랜드 소개", href: "#brand-intro" },
      { label: "브랜드 방향성", href: "#brand-vision" },
      { label: "제조시설 & 품질", href: "#brand-quality" },
      { label: "회사 연혁", href: "#brand-history" },
    ],
  },
  { label: "쇼핑", href: "#shop", highlight: true, mega: true },
  {
    label: "매장안내",
    href: "#stores",
    dropdown: STORES.map((s) => ({ label: s.name, href: s.href })),
  },
  {
    label: "이벤트&소식",
    href: "#news",
    dropdown: [
      { label: "쌍교 소식", href: "#news-notice" },
      { label: "사회공헌", href: "#news-social" },
      { label: "SNS 소식", href: "#news-sns" },
      { label: "1:1 문의하기", href: "#news-contact" },
    ],
  },
];

/* ────────────────────────────────────────────────
   데스크톱 메가 드롭다운 컬럼
──────────────────────────────────────────────── */
function MegaCol({ col, isLast, onClose }: { col: ShopCol; isLast: boolean; onClose: () => void }) {
  return (
    <div
      className={`px-4 flex-shrink-0 ${!isLast ? "border-r border-[#EFEFEF]" : ""}`}
      style={{ minWidth: col.groups ? 128 : 108 }}
    >
      {/* 컬럼 헤더 */}
      <div className="mb-3 pb-2.5 border-b border-[#EFEFEF]">
        <div className="text-[13.5px] font-bold text-[#1A1A1A] tracking-tight leading-snug">{col.title}</div>
        <div className="text-[9.5px] font-semibold text-[#C0C0C0] tracking-[0.12em] uppercase mt-0.5" style={{ fontFamily: "'Montserrat', sans-serif" }}>{col.en}</div>
      </div>

      {/* 그룹형 (메뉴별, 기획전) */}
      {col.groups && (
        <div className="space-y-3.5">
          {col.groups.map((g) => (
            <div key={g.groupTitle}>
              <p className="text-[10px] font-bold text-[#999] tracking-wide mb-1.5 px-0.5"
                 style={{ fontFamily: "'Noto Serif KR', serif" }}>
                {g.groupTitle}
              </p>
              <ul className="space-y-0.5">
                {g.items.map((it) => (
                  <li key={it.label}>
                    <Link
                      href={it.href}
                      onClick={onClose}
                      className="flex items-center gap-2 px-1.5 py-[5px] rounded text-[12.5px] text-[#444] hover:bg-[#FAF7F2] hover:text-[#C8A96E] transition-all duration-150 whitespace-nowrap"
                    >
                      <span className={`w-[5px] h-[5px] rounded-full flex-shrink-0 ${DOT_COLORS[it.dot] || "bg-gray-400"}`} />
                      {it.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* 일반형 */}
      {col.items && (
        <ul className="space-y-0.5">
          {col.items.map((it) => (
            <li key={it.label}>
              <Link
                href={it.href}
                onClick={onClose}
                className={`flex items-center gap-2 px-1.5 py-[5px] rounded text-[12.5px] hover:bg-[#FAF7F2] hover:text-[#C8A96E] transition-all duration-150 whitespace-nowrap
                  ${col.isAll && it.label === "전체보기" ? "font-semibold text-[#1A1A1A]" : "text-[#444]"}`}
              >
                <span className={`w-[5px] h-[5px] rounded-full flex-shrink-0 ${DOT_COLORS[it.dot] || "bg-gray-400"}`} />
                {it.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ────────────────────────────────────────────────
   모바일 쇼핑 메뉴 — 대분류 아코디언
──────────────────────────────────────────────── */
function MobileShoppingMenu({ onClose }: { onClose: () => void }) {
  const [openCat, setOpenCat] = useState<string | null>(null);

  return (
    <div className="bg-[#FAFAF8] pb-2">
      {SHOPPING_MEGA.map((col) => (
        <div key={col.title} className="border-b border-[#EFEFEF] last:border-0">
          <button
            onClick={() => setOpenCat(openCat === col.title ? null : col.title)}
            className="w-full flex items-center justify-between px-5 py-3.5"
          >
            <div className="flex items-center gap-2.5">
              <span className="text-[14px] font-bold text-[#1A1A1A] tracking-tight">{col.title}</span>
              <span
                className="text-[9px] font-semibold text-[#C0C0C0] tracking-[0.1em] uppercase"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {col.en}
              </span>
            </div>
            <ChevronDown
              size={14}
              className={`text-[#BBBBBB] transition-transform duration-200 flex-shrink-0 ${
                openCat === col.title ? "rotate-180 text-[#C8A96E]" : ""
              }`}
            />
          </button>

          {openCat === col.title && (
            <div className="bg-white pb-3 pt-1">
              {/* 그룹형 */}
              {col.groups && col.groups.map((g) => (
                <div key={g.groupTitle} className="px-5 mb-1">
                  <p
                    className="text-[10px] font-bold text-[#AAAAAA] tracking-wide mt-2 mb-1"
                    style={{ fontFamily: "'Noto Serif KR', serif" }}
                  >
                    {g.groupTitle}
                  </p>
                  {g.items.map((sub) => (
                    <a
                      key={sub.label}
                      href={sub.href}
                      onClick={onClose}
                      className="flex items-center gap-2.5 py-2 text-[13px] text-[#555] hover:text-[#C8A96E] transition-colors pl-1"
                    >
                      <span className={`w-[5px] h-[5px] rounded-full flex-shrink-0 ${DOT_COLORS[sub.dot] || "bg-gray-400"}`} />
                      {sub.label}
                      <ChevronRight size={11} className="ml-auto text-[#DDDDDD]" />
                    </a>
                  ))}
                </div>
              ))}
              {/* 일반형 */}
              {col.items && (
                <div className="px-5 space-y-0">
                  {col.items.map((sub) => (
                    <a
                      key={sub.label}
                      href={sub.href}
                      onClick={onClose}
                      className={`flex items-center gap-2.5 py-2 text-[13px] hover:text-[#C8A96E] transition-colors
                        ${col.isAll && sub.label === "전체보기" ? "font-semibold text-[#1A1A1A]" : "text-[#555]"}`}
                    >
                      <span className={`w-[5px] h-[5px] rounded-full flex-shrink-0 ${DOT_COLORS[sub.dot] || "bg-gray-400"}`} />
                      {sub.label}
                      <ChevronRight size={11} className="ml-auto text-[#DDDDDD]" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/* ────────────────────────────────────────────────
   메인 GNB
──────────────────────────────────────────────── */
export default function GNB() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMouseEnter = (label: string) => {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    setActiveNav(label);
  };
  const handleMouseLeave = () => {
    leaveTimer.current = setTimeout(() => setActiveNav(null), 120);
  };
  const closeNav = () => setActiveNav(null);

  return (
    <>
      {/* ── TOP UTILITY BAR ── */}
      <div className="bg-[#1A1A1A] text-[#888] text-[11px] h-9 hidden md:flex items-center">
        <div className="container flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span
              className="text-[#C8A96E] font-semibold tracking-[0.12em] uppercase text-[9.5px] mr-1"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              매장
            </span>
            {STORES.map((s, i) => (
              <span key={s.name} className="flex items-center gap-2">
                {i > 0 && <span className="text-[#3A3A3A]">·</span>}
                <a href={s.href} className="hover:text-[#C8A96E] transition-colors duration-150">{s.name}</a>
              </span>
            ))}
          </div>
          <div className="flex items-center gap-4">
            {["로그인", "회원가입", "주문조회", "고객센터"].map((t, i) => (
              <span key={t} className="flex items-center gap-4">
                {i > 0 && <span className="w-px h-2.5 bg-[#3A3A3A]" />}
                <a href="#" className="hover:text-[#DDDDDD] transition-colors duration-150">{t}</a>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── MAIN HEADER ── */}
      <header
        className={`bg-white sticky top-0 z-50 transition-shadow duration-300 ${
          scrolled ? "shadow-[0_2px_20px_rgba(0,0,0,0.10)]" : "shadow-[0_1px_0_#E8E8E8]"
        }`}
      >
        <div className="container flex items-center justify-between h-[72px]">

          {/* LOGO */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <img
              src="https://ssangkyomall.com/Foxsens/images/logo.png"
              alt="쌍교숯불갈비"
              className="h-10 w-auto"
            />
          </Link>

          {/* GNB — desktop */}
          <nav className="hidden md:flex items-center" onMouseLeave={handleMouseLeave}>
            {NAV_ITEMS.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => handleMouseEnter(item.label)}
              >
                <a
                  href={item.href}
                  className={`flex items-center gap-0.5 px-5 h-[72px] text-[15px] font-semibold tracking-tight transition-colors duration-200 relative
                    ${item.highlight ? "text-[#C8A96E]" : "text-[#222] hover:text-[#C8A96E]"}
                    after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2
                    after:h-[3px] after:bg-[#C8A96E] after:rounded-t-sm after:transition-all after:duration-250
                    ${activeNav === item.label ? "text-[#C8A96E] after:w-[calc(100%-40px)]" : "after:w-0"}
                  `}
                >
                  {item.label}
                  {item.highlight && (
                    <span
                      className="ml-1.5 text-[8.5px] font-bold text-white bg-[#E85C3A] px-1.5 py-[3px] rounded-sm leading-none tracking-wider"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      HOT
                    </span>
                  )}
                </a>

                {/* ── MEGA DROPDOWN (쇼핑) ── */}
                {item.mega && (
                  <div
                    className={`absolute top-[72px] left-1/2 -translate-x-1/2 bg-white border-t-[2px] border-[#C8A96E]
                      shadow-[0_8px_40px_rgba(0,0,0,0.11)] rounded-b-xl overflow-hidden
                      transition-all duration-200 origin-top
                      ${activeNav === item.label ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-2 invisible"}
                    `}
                    style={{ minWidth: 820 }}
                    onMouseEnter={() => handleMouseEnter(item.label)}
                  >
                    <div className="flex px-4 pt-5 pb-4">
                      {SHOPPING_MEGA.map((col, ci) => (
                        <MegaCol key={col.title} col={col} isLast={ci === SHOPPING_MEGA.length - 1} onClose={closeNav} />
                      ))}
                    </div>
                    {/* Footer CTA */}
                    <div className="border-t border-[#F0F0F0] px-6 py-3 flex gap-2.5">
                      <Link
                        href="/shop/best"
                        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-[12px] font-semibold text-[#444] border border-[#DDD] rounded-lg hover:border-[#C8A96E] hover:text-[#C8A96E] transition-all duration-150"
                      >
                        베스트 바로가기
                      </Link>
                      <Link
                        href="/shop/deal-oneday"
                        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-[12px] font-semibold text-[#444] border border-[#DDD] rounded-lg hover:border-[#E85C3A] hover:text-[#E85C3A] transition-all duration-150"
                      >
                        이달의 특가
                      </Link>
                      <Link
                        href="/shop/all"
                        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-[12px] font-semibold text-white bg-[#1A1A1A] rounded-lg hover:bg-[#C8A96E] transition-all duration-200"
                      >
                        전체 상품 보기 →
                      </Link>
                    </div>
                  </div>
                )}

                {/* ── REGULAR DROPDOWN ── */}
                {!item.mega && item.dropdown && (
                  <div
                    className={`absolute top-[72px] left-1/2 -translate-x-1/2 bg-white border-t-[2px] border-[#C8A96E]
                      shadow-[0_8px_30px_rgba(0,0,0,0.10)] rounded-b-xl overflow-hidden min-w-[160px]
                      transition-all duration-200 origin-top
                      ${activeNav === item.label ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-2 invisible"}
                    `}
                    onMouseEnter={() => handleMouseEnter(item.label)}
                  >
                    <ul className="py-3.5">
                      {item.dropdown.map((sub) => (
                        <li key={sub.label}>
                          <a
                            href={sub.href}
                            className="block px-6 py-2 text-[13px] text-[#444] hover:bg-[#FAF7F2] hover:text-[#C8A96E] transition-all duration-150 whitespace-nowrap"
                          >
                            {sub.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* ICONS */}
          <div className="flex items-center gap-1">
            <a href="#search" className="hidden md:flex w-10 h-10 items-center justify-center rounded-lg text-[#444] hover:bg-[#F5F5F5] hover:text-[#C8A96E] transition-all duration-150">
              <Search size={19} />
            </a>
            <a href="#wishlist" className="hidden md:flex w-10 h-10 items-center justify-center rounded-lg text-[#444] hover:bg-[#F5F5F5] hover:text-[#C8A96E] transition-all duration-150">
              <Heart size={19} />
            </a>
            <a href="#cart" className="relative w-10 h-10 flex items-center justify-center rounded-lg text-[#444] hover:bg-[#F5F5F5] hover:text-[#C8A96E] transition-all duration-150">
              <ShoppingBag size={19} />
              <span
                className="absolute top-1 right-1 w-[15px] h-[15px] bg-[#E85C3A] text-white text-[8px] font-bold rounded-full flex items-center justify-center"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                0
              </span>
            </a>
            <span className="hidden md:block w-px h-5 bg-[#E8E8E8] mx-1" />
            <a href="#mypage" className="hidden md:flex w-10 h-10 items-center justify-center rounded-lg text-[#444] hover:bg-[#F5F5F5] hover:text-[#C8A96E] transition-all duration-150">
              <User size={19} />
            </a>
            {/* Mobile hamburger */}
            <button
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg text-[#333] hover:bg-[#F5F5F5]"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* ── MOBILE MENU ── */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[#E8E8E8] bg-white max-h-[80vh] overflow-y-auto">
            {NAV_ITEMS.map((item) => (
              <div key={item.label} className="border-b border-[#F0F0F0]">
                <a
                  href={item.href}
                  className={`flex items-center justify-between px-5 py-4 text-[15px] font-semibold tracking-tight ${item.highlight ? "text-[#C8A96E]" : "text-[#1A1A1A]"}`}
                  onClick={() => !item.dropdown && !item.mega && setMobileOpen(false)}
                >
                  {item.label}
                  {(item.dropdown || item.mega) && <ChevronDown size={15} className="text-[#BBBBBB]" />}
                </a>
                {item.dropdown && (
                  <div className="bg-[#FAFAF8] px-5 pb-3 pt-0.5">
                    {item.dropdown.map((sub) => (
                      <a
                        key={sub.label}
                        href={sub.href}
                        className="block py-2 text-[13px] text-[#666] hover:text-[#C8A96E] transition-colors"
                        onClick={() => setMobileOpen(false)}
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                )}
                {item.mega && (
                  <MobileShoppingMenu onClose={() => setMobileOpen(false)} />
                )}
              </div>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
