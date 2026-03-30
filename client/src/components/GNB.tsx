/**
 * 쌍교숯불갈비 GNB (Global Navigation Bar)
 * Design: Ember & Craft — 숯불 골드(#C8A96E) + 매운 레드(#E85C3A)
 * - Top utility bar: 매장 목록 + 로그인/회원가입/주문조회
 * - Main header: 로고 + 메가 드롭다운 GNB + 아이콘
 * - 쇼핑 메뉴: 7컬럼 메가 드롭다운 (전체/베스트/돼지갈비/삼겹살/떡갈비/밀키트/선물세트)
 */
import { useState, useRef, useEffect } from "react";
import { ShoppingBag, Search, Heart, User, Menu, X, ChevronDown, ChevronRight } from "lucide-react";

const STORES = [
  { name: "담양본점", href: "#store-1" },
  { name: "광주송정점", href: "#store-2" },
  { name: "광주노대점", href: "#store-3" },
  { name: "전남광양점", href: "#store-4" },
  { name: "충남아산점", href: "#store-5" },
  { name: "전남순천점", href: "#store-6" },
];

const SHOPPING_MEGA = [
  {
    title: "전체상품",
    en: "ALL",
    isAll: true,
    items: [
      { label: "전체상품", href: "#shop", dot: "all" },
      { label: "베스트", href: "#shop-best", dot: "best" },
      { label: "신상품", href: "#shop-new", dot: "new" },
    ],
  },
  {
    title: "돼지갈비",
    en: "PORK RIBS",
    items: [
      { label: "매운맛", href: "#shop-pork-spicy", dot: "spicy" },
      { label: "안매운맛", href: "#shop-pork-mild", dot: "mild" },
    ],
  },
  {
    title: "삼겹살",
    en: "PORK BELLY",
    items: [
      { label: "숯불삼겹살", href: "#shop-belly", dot: "mild" },
    ],
  },
  {
    title: "떡갈비",
    en: "TTEOKGALBI",
    items: [
      { label: "매운맛", href: "#shop-tteok-spicy", dot: "spicy" },
      { label: "안매운맛", href: "#shop-tteok-mild", dot: "mild" },
    ],
  },
  {
    title: "밀키트/완제품",
    en: "MEAL KIT",
    items: [
      { label: "밀키트", href: "#shop-kit", dot: "kit" },
      { label: "완제품", href: "#shop-ready", dot: "kit" },
    ],
  },
  {
    title: "선물세트",
    en: "GIFT SET",
    items: [
      { label: "전체 선물세트", href: "#shop-gift", dot: "set" },
      { label: "명절 선물세트", href: "#shop-holiday", dot: "set" },
      { label: "프리미엄 세트", href: "#shop-premium", dot: "set" },
    ],
  },
];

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
  {
    label: "쇼핑",
    href: "#shop",
    highlight: true,
    mega: true,
  },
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

const DOT_COLORS: Record<string, string> = {
  spicy: "bg-[#E85C3A]",
  mild: "bg-[#C8A96E]",
  best: "bg-[#F5A623]",
  new: "bg-[#4A90D9]",
  set: "bg-[#4A90D9]",
  kit: "bg-[#7B5EA7]",
  all: "bg-[#999]",
};

/* ── 모바일 쇼핑 메뉴: 대분류/소분류 아코디언 ── */
function MobileShoppingMenu({ onClose }: { onClose: () => void }) {
  const [openCat, setOpenCat] = useState<string | null>(null);

  return (
    <div className="bg-[#FAFAF8] pb-2">
      {/* 전체상품 — 아코디언 (전체상품/베스트/신상품) */}
      {SHOPPING_MEGA.filter((c) => c.isAll).map((col) => (
        <div key={col.title} className="border-b border-[#EFEFEF]">
          <button
            onClick={() => setOpenCat(openCat === col.title ? null : col.title)}
            className="w-full flex items-center justify-between px-5 py-3"
          >
            <div className="flex items-center gap-2">
              <span className="text-[14px] font-bold text-[#C8A96E]">{col.title}</span>
              <span className="text-[10px] font-semibold text-[#BBB] tracking-widest uppercase font-['Montserrat']">{col.en}</span>
            </div>
            <ChevronDown
              size={15}
              className={`text-[#AAA] transition-transform duration-200 ${
                openCat === col.title ? "rotate-180 text-[#C8A96E]" : ""
              }`}
            />
          </button>
          {openCat === col.title && (
            <div className="bg-white px-5 pb-3 pt-1 space-y-0.5">
              {col.items.map((sub) => (
                <a
                  key={sub.label}
                  href={sub.href}
                  onClick={onClose}
                  className="flex items-center gap-2.5 py-2.5 text-[13px] text-[#555] hover:text-[#C8A96E] transition-colors"
                >
                  <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${DOT_COLORS[sub.dot] || "bg-gray-400"}`} />
                  {sub.label}
                  <ChevronRight size={12} className="ml-auto text-[#CCC]" />
                </a>
              ))}
            </div>
          )}
        </div>
      ))}

      {/* 나머지 대분류 아코디언 (베스트 제외) */}
      {SHOPPING_MEGA.filter((c) => !c.isAll).map((col) => (
        <div key={col.title} className="border-b border-[#EFEFEF] last:border-0">
          <button
            onClick={() => setOpenCat(openCat === col.title ? null : col.title)}
            className="w-full flex items-center justify-between px-5 py-3"
          >
            <div className="flex items-center gap-2">
              <span className="text-[14px] font-bold text-[#222]">{col.title}</span>
              <span className="text-[10px] font-semibold text-[#BBB] tracking-widest uppercase font-['Montserrat']">{col.en}</span>
            </div>
            <ChevronDown
              size={15}
              className={`text-[#AAA] transition-transform duration-200 ${
                openCat === col.title ? "rotate-180 text-[#C8A96E]" : ""
              }`}
            />
          </button>

          {/* 소분류 */}
          {openCat === col.title && (
            <div className="bg-white px-5 pb-3 pt-1 space-y-0.5">
              {col.items.map((sub) => (
                <a
                  key={sub.label}
                  href={sub.href}
                  onClick={onClose}
                  className="flex items-center gap-2.5 py-2.5 text-[13px] text-[#555] hover:text-[#C8A96E] transition-colors"
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                      DOT_COLORS[sub.dot] || "bg-gray-400"
                    }`}
                  />
                  {sub.label}
                  <ChevronRight size={12} className="ml-auto text-[#CCC]" />
                </a>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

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

  return (
    <>
      {/* ── TOP UTILITY BAR ── */}
      <div className="bg-[#1A1A1A] text-[#999] text-[11px] h-9 hidden md:flex items-center">
        <div className="container flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-[#C8A96E] font-semibold tracking-widest uppercase text-[10px] font-['Montserrat']">매장</span>
            {STORES.map((s, i) => (
              <span key={s.name} className="flex items-center gap-2">
                {i > 0 && <span className="text-[#444]">·</span>}
                <a href={s.href} className="hover:text-[#C8A96E] transition-colors duration-150">{s.name}</a>
              </span>
            ))}
          </div>
          <div className="flex items-center gap-4">
            {["로그인", "회원가입", "주문조회", "고객센터"].map((t, i) => (
              <span key={t} className="flex items-center gap-4">
                {i > 0 && <span className="w-px h-2.5 bg-[#444]" />}
                <a href="#" className="hover:text-white transition-colors duration-150">{t}</a>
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
          <a href="/" className="flex items-center gap-2 flex-shrink-0">
            <img
              src="https://ssangkyomall.com/Foxsens/images/logo.png"
              alt="쌍교숯불갈비"
              className="h-10 w-auto"
            />
          </a>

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
                    <span className="ml-1 text-[9px] font-bold text-white bg-[#E85C3A] px-1 py-0.5 rounded-sm font-['Montserrat'] leading-none">
                      HOT
                    </span>
                  )}
                </a>

                {/* ── MEGA DROPDOWN (쇼핑) ── */}
                {item.mega && (
                  <div
                    className={`absolute top-[72px] left-1/2 -translate-x-1/2 bg-white border-t-[3px] border-[#C8A96E]
                      shadow-[0_8px_40px_rgba(0,0,0,0.13)] rounded-b-xl overflow-hidden
                      transition-all duration-220 origin-top
                      ${activeNav === item.label ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-2 invisible"}
                    `}
                    style={{ minWidth: 660 }}
                    onMouseEnter={() => handleMouseEnter(item.label)}
                  >
                    <div className="flex px-7 pt-6 pb-5 gap-0">
                      {SHOPPING_MEGA.map((col, ci) => (
                        <div
                          key={col.title}
                          className={`px-4 ${ci < SHOPPING_MEGA.length - 1 ? "border-r border-[#F0F0F0]" : ""} ${col.isAll ? "min-w-[90px]" : "min-w-[80px]"}`}
                        >
                          <div className="mb-2.5 pb-2 border-b border-[#F0F0F0]">
                            <div className="text-[14px] font-bold text-[#222] tracking-tight leading-tight">{col.title}</div>
                            <div className="text-[10px] font-semibold text-[#BBB] tracking-widest uppercase font-['Montserrat'] mt-0.5">{col.en}</div>
                          </div>
                          {col.isAll ? (
                            <ul className="space-y-0.5">
                              {col.items.map((subItem) => (
                                <li key={subItem.label}>
                                  <a
                                    href={subItem.href}
                                    className="flex items-center gap-2 px-2 py-1.5 rounded-md text-[13px] text-[#555] hover:bg-[#FAF7F2] hover:text-[#C8A96E] transition-all duration-150 whitespace-nowrap"
                                  >
                                    <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${DOT_COLORS[subItem.dot] || "bg-gray-400"}`} />
                                    {subItem.label}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <ul className="space-y-0.5">
                              {col.items.map((item) => (
                                <li key={item.label}>
                                  <a
                                    href={item.href}
                                    className="flex items-center gap-2 px-2 py-1.5 rounded-md text-[13px] text-[#555] hover:bg-[#FAF7F2] hover:text-[#C8A96E] transition-all duration-150 whitespace-nowrap"
                                  >
                                    <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${DOT_COLORS[item.dot] || "bg-gray-400"}`} />
                                    {item.label}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                    {/* Footer CTA */}
                    <div className="border-t border-[#F0F0F0] px-7 py-3 flex gap-2.5">
                      <a href="#shop-best" className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-[13px] font-semibold text-[#444] border border-[#DDD] rounded-lg hover:border-[#C8A96E] hover:text-[#C8A96E] transition-all duration-150">
                        🔥 베스트 바로가기
                      </a>
                      <a href="#shop" className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-[13px] font-semibold text-white bg-[#222] rounded-lg hover:bg-[#C8A96E] transition-all duration-200">
                        전체 상품 보기 →
                      </a>
                    </div>
                  </div>
                )}

                {/* ── REGULAR DROPDOWN ── */}
                {!item.mega && item.dropdown && (
                  <div
                    className={`absolute top-[72px] left-1/2 -translate-x-1/2 bg-white border-t-[3px] border-[#C8A96E]
                      shadow-[0_8px_30px_rgba(0,0,0,0.12)] rounded-b-xl overflow-hidden min-w-[160px]
                      transition-all duration-220 origin-top
                      ${activeNav === item.label ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-2 invisible"}
                    `}
                    onMouseEnter={() => handleMouseEnter(item.label)}
                  >
                    <ul className="py-4">
                      {item.dropdown.map((sub) => (
                        <li key={sub.label}>
                          <a
                            href={sub.href}
                            className="block px-6 py-2.5 text-[13.5px] text-[#444] hover:bg-[#FAF7F2] hover:text-[#C8A96E] hover:pl-7 transition-all duration-150 whitespace-nowrap"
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
            <a href="#search" className="hidden md:flex w-10 h-10 items-center justify-center rounded-lg text-[#333] hover:bg-[#F5F5F5] hover:text-[#C8A96E] transition-all duration-150">
              <Search size={20} />
            </a>
            <a href="#wishlist" className="hidden md:flex w-10 h-10 items-center justify-center rounded-lg text-[#333] hover:bg-[#F5F5F5] hover:text-[#C8A96E] transition-all duration-150">
              <Heart size={20} />
            </a>
            <a href="#cart" className="relative w-10 h-10 flex items-center justify-center rounded-lg text-[#333] hover:bg-[#F5F5F5] hover:text-[#C8A96E] transition-all duration-150">
              <ShoppingBag size={20} />
              <span className="absolute top-1 right-1 w-4 h-4 bg-[#E85C3A] text-white text-[9px] font-bold rounded-full flex items-center justify-center font-['Montserrat']">
                0
              </span>
            </a>
            <span className="hidden md:block w-px h-5 bg-[#E8E8E8] mx-1" />
            <a href="#mypage" className="hidden md:flex w-10 h-10 items-center justify-center rounded-lg text-[#333] hover:bg-[#F5F5F5] hover:text-[#C8A96E] transition-all duration-150">
              <User size={20} />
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
          <div className="md:hidden border-t border-[#E8E8E8] bg-white">
            {NAV_ITEMS.map((item) => (
              <div key={item.label} className="border-b border-[#F5F5F5]">
                <a
                  href={item.href}
                  className={`flex items-center justify-between px-5 py-4 text-[15px] font-semibold ${item.highlight ? "text-[#C8A96E]" : "text-[#222]"}`}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                  {item.dropdown || item.mega ? <ChevronDown size={16} className="text-[#999]" /> : null}
                </a>
                {/* Mobile sub items */}
                {item.dropdown && (
                  <div className="bg-[#FAFAF8] px-5 pb-3">
                    {item.dropdown.map((sub) => (
                      <a key={sub.label} href={sub.href} className="block py-2 text-[13px] text-[#666] hover:text-[#C8A96E]" onClick={() => setMobileOpen(false)}>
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
