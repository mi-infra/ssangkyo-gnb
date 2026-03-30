/**
 * 쌍교숯불갈비 홈 페이지
 * Design: Ember & Craft — 숯불 골드 + 매운 레드 + 한지 오프화이트
 * Sections: Hero → 핵심가치 → 베스트상품 → 브랜드스토리 → 매장안내 → Footer
 */
import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Clock, ChevronRight, Star, Flame, ShoppingBag, ArrowRight } from "lucide-react";

/* ── 이미지 URL ── */
const HERO_MAIN = "https://d2xsxph8kpxj0f.cloudfront.net/310519663140358940/SvmLs8ctMR5bgxnMdmZWT5/hero_main-LS4nbTpSBk6WAKcz6QRAL3.webp";
const HERO_BRAND = "https://d2xsxph8kpxj0f.cloudfront.net/310519663140358940/SvmLs8ctMR5bgxnMdmZWT5/hero_brand-GTrZyLCC9pqiUW9wRrqbSR.webp";
const HERO_PRODUCTS = "https://d2xsxph8kpxj0f.cloudfront.net/310519663140358940/SvmLs8ctMR5bgxnMdmZWT5/hero_products-bc3oEJzaHwjDXEzYtAhJRr.webp";

/* ── 실제 상품 이미지 ── */
const PRODUCTS = [
  {
    id: 1,
    name: "구워진 숯불 돼지갈비",
    en: "Charcoal Pork Ribs",
    price: 13500,
    rating: 4.8,
    reviews: 526,
    tag: "BEST",
    tagColor: "bg-[#C8A96E]",
    category: "돼지갈비",
    img: "https://ssangkyomall.com/web/product/medium/202511/6f0784a8c7cfd5ef6473834cdc483652.png",
    desc: "국내산 돼지갈비를 참숯에 직화로 구워 불향을 가득 담았습니다.",
    badge: "",
  },
  {
    id: 2,
    name: "구워진 숯불 매운갈비",
    en: "Spicy Charcoal Ribs",
    price: 14000,
    rating: 4.8,
    reviews: 427,
    tag: "HOT",
    tagColor: "bg-[#E85C3A]",
    category: "돼지갈비",
    img: "https://ssangkyomall.com/web/product/medium/202511/a5a1a4045ada029fe2a6700b5e49d65a.png",
    desc: "매콤한 특제 양념을 더해 구운 중독성 있는 매운맛 갈비.",
    badge: "🌶 매운맛",
  },
  {
    id: 3,
    name: "구워진 숯불삼겹살",
    en: "Charcoal Pork Belly",
    price: 12000,
    rating: 4.7,
    reviews: 312,
    tag: "",
    tagColor: "",
    category: "삼겹살",
    img: "https://ssangkyomall.com/web/product/medium/202511/53ad89f97e7afa4732af11005dc32448.png",
    desc: "숯불 향이 배어든 촉촉하고 고소한 삼겹살.",
    badge: "",
  },
  {
    id: 4,
    name: "구워진 숯불 한우떡갈비",
    en: "Hanwoo Tteokgalbi",
    price: 18000,
    rating: 4.9,
    reviews: 284,
    tag: "PREMIUM",
    tagColor: "bg-[#1A1A1A]",
    category: "떡갈비",
    img: "https://ssangkyomall.com/web/product/medium/202511/4dff937e27c5a65ee2514f7206a21c2a.png",
    desc: "국내산 한우에 과일과 채소를 더해 육즙 가득한 프리미엄 떡갈비.",
    badge: "🥩 한우",
  },
  {
    id: 5,
    name: "구워진 숯불 돼지떡갈비",
    en: "Pork Tteokgalbi",
    price: 12500,
    rating: 4.8,
    reviews: 198,
    tag: "",
    tagColor: "",
    category: "떡갈비",
    img: "https://ssangkyomall.com/web/product/medium/202511/99f8952c519a0b6e3c8162cb0a148782.png",
    desc: "국내산 돼지고기를 두툼하게 빚어 구운 풍미 있는 떡갈비.",
    badge: "",
  },
  {
    id: 6,
    name: "쌍교숯불갈비 실속세트",
    en: "Value Set",
    price: 62500,
    rating: 4.8,
    reviews: 19,
    tag: "SET",
    tagColor: "bg-[#4A90D9]",
    category: "선물세트",
    img: "https://ssangkyomall.com/web/product/medium/202601/71fa7658a4820d7260dc47ce282dcfdf.jpg",
    desc: "갈비와 떡갈비를 한 번에 즐길 수 있는 실속 구성 세트.",
    badge: "🎁 세트",
  },
  {
    id: 7,
    name: "쌍교숯불갈비 선물세트 명절",
    en: "Holiday Gift Set",
    price: 125000,
    rating: 4.8,
    reviews: 17,
    tag: "GIFT",
    tagColor: "bg-[#C8A96E]",
    category: "선물세트",
    img: "https://ssangkyomall.com/web/product/medium/202601/20b60168e25c9e6fa32ebd163d76f26c.jpg",
    desc: "명절 선물로 최적인 프리미엄 구성의 쌍교 대표 선물세트.",
    badge: "🎁 명절",
  },
  {
    id: 8,
    name: "양념돼지갈비 1kg",
    en: "Seasoned Pork Ribs 1kg",
    price: 28000,
    rating: 4.7,
    reviews: 156,
    tag: "",
    tagColor: "",
    category: "돼지갈비",
    img: "https://ssangkyomall.com/web/product/medium/202511/c150f683966573cdc54dd8f022d7a11f.jpg",
    desc: "쌍교 특제 양념에 재운 돼지갈비 1kg 대용량 구성.",
    badge: "",
  },
];

const STORES = [
  { name: "담양본점", addr: "전남 담양군 봉산면 송강정로 212", tel: "061-382-0012", hours: "11:00 ~ 21:00", holiday: "명절 3일간 휴무" },
  { name: "광주송정점", addr: "광주광역시 광산구 송정동", tel: "062-941-0012", hours: "11:00 ~ 21:00", holiday: "명절 3일간 휴무" },
  { name: "광주노대점", addr: "광주광역시 남구 노대동", tel: "062-671-0012", hours: "11:00 ~ 21:00", holiday: "명절 3일간 휴무" },
  { name: "전남광양점", addr: "전라남도 광양시", tel: "061-762-0012", hours: "11:00 ~ 21:00", holiday: "명절 3일간 휴무" },
  { name: "충남아산점", addr: "충청남도 아산시", tel: "041-532-0012", hours: "11:00 ~ 21:00", holiday: "명절 3일간 휴무" },
  { name: "전남순천점", addr: "전라남도 순천시", tel: "061-741-0012", hours: "11:00 ~ 21:00", holiday: "명절 3일간 휴무" },
];

const CATEGORIES = ["전체", "돼지갈비", "삼겹살", "떡갈비", "선물세트"];

/* ── 애니메이션 헬퍼 ── */
function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── 섹션 타이틀 ── */
function SectionTitle({ en, ko, sub }: { en: string; ko: string; sub?: string }) {
  return (
    <div className="text-center mb-12">
      <p className="text-[11px] font-bold tracking-[0.3em] text-[#C8A96E] uppercase font-['Montserrat'] mb-2">{en}</p>
      <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] font-['Noto_Serif_KR'] leading-tight">{ko}</h2>
      {sub && <p className="mt-3 text-[15px] text-[#777] leading-relaxed">{sub}</p>}
    </div>
  );
}

/* ── 상품 카드 ── */
function ProductCard({ p }: { p: typeof PRODUCTS[0] }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="group bg-white rounded-2xl overflow-hidden shadow-[0_2px_16px_rgba(0,0,0,0.07)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.14)] transition-all duration-300 cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative overflow-hidden aspect-square bg-[#F8F7F5]">
        <img
          src={p.img}
          alt={p.name}
          className={`w-full h-full object-cover transition-transform duration-500 ${hovered ? "scale-108" : "scale-100"}`}
          style={{ transform: hovered ? "scale(1.08)" : "scale(1)" }}
        />
        {p.tag && (
          <span className={`absolute top-3 left-3 ${p.tagColor} text-white text-[10px] font-bold px-2 py-1 rounded-md font-['Montserrat'] tracking-wide`}>
            {p.tag}
          </span>
        )}
        {p.badge && (
          <span className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm text-[12px] font-semibold text-[#333] px-2.5 py-1 rounded-full shadow-sm">
            {p.badge}
          </span>
        )}
        <div className={`absolute inset-0 bg-black/40 flex items-center justify-center gap-2 transition-opacity duration-300 ${hovered ? "opacity-100" : "opacity-0"}`}>
          <button className="flex items-center gap-1.5 bg-[#C8A96E] text-white text-[13px] font-semibold px-5 py-2.5 rounded-full hover:bg-[#b8956a] transition-colors">
            <ShoppingBag size={14} /> 바로구매
          </button>
        </div>
      </div>
      <div className="p-4">
        <p className="text-[11px] text-[#C8A96E] font-semibold tracking-wide uppercase font-['Montserrat'] mb-1">{p.en}</p>
        <h3 className="text-[15px] font-bold text-[#1A1A1A] leading-snug mb-1.5">{p.name}</h3>
        <p className="text-[12px] text-[#888] leading-relaxed mb-3 line-clamp-2">{p.desc}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star size={12} className="fill-[#F5A623] text-[#F5A623]" />
            <span className="text-[12px] font-semibold text-[#555]">{p.rating}</span>
            <span className="text-[11px] text-[#AAA]">({p.reviews})</span>
          </div>
          <span className="text-[16px] font-bold text-[#1A1A1A]">
            {p.price.toLocaleString()}
            <span className="text-[12px] font-normal text-[#888] ml-0.5">원</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [heroIdx, setHeroIdx] = useState(0);
  const [activeCat, setActiveCat] = useState("전체");
  const [activeStore, setActiveStore] = useState(0);

  const HEROES = [
    {
      img: HERO_MAIN,
      tag: "25년 전통의 맛",
      title: "이름난 갈비 맛,\n이유있는 명성",
      sub: "정직한 숯불과 풍미깊은 직화의 향\n집에서도 간편하게 즐기세요.",
      cta: "지금 주문하기",
      cta2: "브랜드 스토리",
    },
    {
      img: HERO_PRODUCTS,
      tag: "쇼핑몰 전용 메뉴",
      title: "집에서도\n매장의 그 맛 그대로",
      sub: "주문 당일배송으로 빠르고 신선하게\n간편 조리 3분이면 완성됩니다.",
      cta: "전체 상품 보기",
      cta2: "베스트 상품",
    },
    {
      img: HERO_BRAND,
      tag: "쌍교숯불갈비 스토리",
      title: "사람과 사람을\n잇는 든든한 다리",
      sub: "철학부터 가치까지\n쌍교의 모든 이야기를 만나보세요.",
      cta: "브랜드 스토리 보기",
      cta2: "매장 안내",
    },
  ];

  useEffect(() => {
    const t = setInterval(() => setHeroIdx((i) => (i + 1) % HEROES.length), 5500);
    return () => clearInterval(t);
  }, []);

  const filteredProducts = activeCat === "전체" ? PRODUCTS : PRODUCTS.filter((p) => p.category === activeCat);

  return (
    <div className="min-h-screen bg-[#FAFAF8]">

      {/* ════════════════════════════════
          HERO SLIDER
      ════════════════════════════════ */}
      <section className="relative h-[560px] md:h-[680px] overflow-hidden">
        {HEROES.map((h, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === heroIdx ? "opacity-100" : "opacity-0"}`}
          >
            <img src={h.img} alt={h.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
          </div>
        ))}
        <div className="relative z-10 container h-full flex flex-col justify-center">
          <motion.div
            key={heroIdx}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-block text-[11px] font-bold tracking-[0.3em] text-[#C8A96E] uppercase font-['Montserrat'] mb-4 border border-[#C8A96E]/50 px-3 py-1.5 rounded-full">
              {HEROES[heroIdx].tag}
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white font-['Noto_Serif_KR'] leading-tight whitespace-pre-line mb-4 drop-shadow-lg">
              {HEROES[heroIdx].title}
            </h1>
            <p className="text-[15px] md:text-[17px] text-white/80 leading-relaxed whitespace-pre-line mb-8 max-w-md">
              {HEROES[heroIdx].sub}
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#shop" className="flex items-center gap-2 bg-[#C8A96E] text-white font-semibold px-7 py-3.5 rounded-full hover:bg-[#b8956a] transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                {HEROES[heroIdx].cta} <ArrowRight size={16} />
              </a>
              <a href="#brand" className="flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white font-semibold px-7 py-3.5 rounded-full border border-white/30 hover:bg-white/25 transition-all duration-200">
                {HEROES[heroIdx].cta2}
              </a>
            </div>
          </motion.div>
        </div>
        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {HEROES.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroIdx(i)}
              className={`rounded-full transition-all duration-300 ${i === heroIdx ? "w-8 h-2 bg-[#C8A96E]" : "w-2 h-2 bg-white/50 hover:bg-white/80"}`}
            />
          ))}
        </div>
      </section>

      {/* ════════════════════════════════
          NOTICE BAR
      ════════════════════════════════ */}
      <div className="bg-[#1A1A1A] text-white py-3 overflow-hidden">
        <div className="flex items-center gap-8 animate-[marquee_25s_linear_infinite] whitespace-nowrap">
          {[
            "🔥 오후 2시 이전 주문 시 당일출고",
            "🎁 회원가입 시 1,000포인트 즉시 증정",
            "⭐ 모든 상품 주문 시 2% 포인트 적립",
            "🚚 쌍교 공식몰 단독 특가 진행 중",
            "🔥 오후 2시 이전 주문 시 당일출고",
            "🎁 회원가입 시 1,000포인트 즉시 증정",
            "⭐ 모든 상품 주문 시 2% 포인트 적립",
          ].map((t, i) => (
            <span key={i} className="text-[13px] font-medium flex-shrink-0">
              {t}
              <span className="mx-8 text-[#444]">|</span>
            </span>
          ))}
        </div>
      </div>

      {/* ════════════════════════════════
          핵심가치 배너
      ════════════════════════════════ */}
      <section className="py-14 bg-white border-b border-[#F0F0F0]">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { hanja: "健", ko: "건강함", en: "Wellness", desc: "믿고 즐길 수 있는 건강한 한 끼", icon: "🌿" },
              { hanja: "正", ko: "정직함", en: "Integrity", desc: "정직한 식재료만을 고집합니다", icon: "⚖️" },
              { hanja: "眞", ko: "진정성", en: "Empathy", desc: "따뜻한 소통과 공감을 나누는 공간", icon: "🤝" },
              { hanja: "細", ko: "서비스", en: "Service", desc: "세심한 서비스로 최고의 경험 제공", icon: "✨" },
            ].map((v, i) => (
              <FadeIn key={v.hanja} delay={i * 0.1}>
                <div className="text-center group">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[#FAF7F2] flex items-center justify-center text-2xl group-hover:bg-[#C8A96E] transition-colors duration-300">
                    <span className="group-hover:grayscale-0 transition-all">{v.icon}</span>
                  </div>
                  <div className="text-2xl font-bold text-[#C8A96E] font-['Noto_Serif_KR'] mb-1">{v.hanja} <span className="text-[15px] text-[#333]">{v.ko}</span></div>
                  <p className="text-[11px] font-semibold tracking-widest text-[#BBB] uppercase font-['Montserrat'] mb-2">{v.en}</p>
                  <p className="text-[13px] text-[#777] leading-relaxed">{v.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          베스트 상품
      ════════════════════════════════ */}
      <section id="shop" className="py-20">
        <div className="container">
          <FadeIn>
            <SectionTitle
              en="SSANGKYO MALL"
              ko="쇼핑몰 베스트 상품"
              sub="쌍교 쇼핑몰에서 꾸준히 사랑받고 있는 인기 상품들을 만나보세요."
            />
          </FadeIn>

          {/* 카테고리 필터 */}
          <FadeIn delay={0.1}>
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCat(cat)}
                  className={`px-5 py-2 rounded-full text-[13px] font-semibold transition-all duration-200 ${
                    activeCat === cat
                      ? "bg-[#1A1A1A] text-white shadow-md"
                      : "bg-white text-[#555] border border-[#E8E8E8] hover:border-[#C8A96E] hover:text-[#C8A96E]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </FadeIn>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filteredProducts.map((p, i) => (
              <FadeIn key={p.id} delay={i * 0.06}>
                <ProductCard p={p} />
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.2}>
            <div className="text-center mt-12">
              <a
                href="https://ssangkyomall.com/category/%EC%A0%84%EC%B2%B4%EC%83%81%ED%92%88/25/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-2 border-[#1A1A1A] text-[#1A1A1A] font-semibold px-8 py-3.5 rounded-full hover:bg-[#1A1A1A] hover:text-white transition-all duration-250"
              >
                전체 상품 보기 <ChevronRight size={16} />
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ════════════════════════════════
          브랜드 스토리
      ════════════════════════════════ */}
      <section id="brand" className="py-20 bg-[#1A1A1A] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={HERO_BRAND} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 container">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <div>
                <p className="text-[11px] font-bold tracking-[0.3em] text-[#C8A96E] uppercase font-['Montserrat'] mb-4">BRAND STORY</p>
                <h2 className="text-4xl md:text-5xl font-bold text-white font-['Noto_Serif_KR'] leading-tight mb-6">
                  쌍교,<br />두 개의 다리
                </h2>
                <p className="text-[15px] text-white/70 leading-relaxed mb-6">
                  첫 번째 다리는 일제 강점기에 착공된 전남선 철도다리.<br />
                  두 번째 다리는 천을 지나기 위해 사람과 차가 다니는 거리.<br /><br />
                  창업주의 고향에 실존하는 두 개의 다리는, 단순한 공간이 아닌 <strong className="text-[#C8A96E]">'연결의 기억'</strong>이자 브랜드 철학의 출발점이 되었습니다.
                </p>
                <div className="space-y-4 mb-8">
                  {[
                    { num: "01", title: "우리의 철학", desc: "쌍교라는 이름은 두 개의 다리를 의미하며, '사람과 사람을 이어주는 든든한 가교'가 되고자 합니다." },
                    { num: "02", title: "25년 넘게 이어온 전통", desc: "정직한 재료로 누구나 믿고 즐길 수 있는 건강한 갈비와 떡갈비를 제공해 왔습니다." },
                    { num: "03", title: "꾸준히 사랑받는 외식 브랜드", desc: "'일상의 새로운 활력'을 전하고 '더 나은 삶'을 위한 건강하고 맛있는 경험을 제공합니다." },
                  ].map((item) => (
                    <div key={item.num} className="flex gap-4 group">
                      <span className="text-[#C8A96E] font-bold text-[13px] font-['Montserrat'] mt-0.5 flex-shrink-0">{item.num}</span>
                      <div>
                        <h4 className="text-white font-semibold text-[14px] mb-1 group-hover:text-[#C8A96E] transition-colors">{item.title}</h4>
                        <p className="text-white/60 text-[13px] leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <a href="#brand-detail" className="inline-flex items-center gap-2 text-[#C8A96E] font-semibold text-[14px] border-b border-[#C8A96E]/40 pb-0.5 hover:border-[#C8A96E] transition-colors">
                  브랜드 스토리 전체 보기 <ArrowRight size={14} />
                </a>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden aspect-[3/4]">
                  <img src={HERO_MAIN} alt="숯불갈비" className="w-full h-full object-cover" />
                </div>
                <div className="space-y-4 pt-8">
                  <div className="rounded-2xl overflow-hidden aspect-square">
                    <img src={HERO_PRODUCTS} alt="상품 구성" className="w-full h-full object-cover" />
                  </div>
                  <div className="bg-[#C8A96E]/15 border border-[#C8A96E]/30 rounded-2xl p-5">
                    <div className="text-[#C8A96E] font-bold text-3xl font-['Montserrat'] mb-1">25<span className="text-lg">년+</span></div>
                    <p className="text-white/70 text-[13px]">이어온 전통의 맛</p>
                    <div className="mt-3 pt-3 border-t border-[#C8A96E]/20">
                      <div className="text-[#C8A96E] font-bold text-2xl font-['Montserrat']">6<span className="text-base">개</span></div>
                      <p className="text-white/70 text-[13px]">전국 매장 운영</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          매장 안내
      ════════════════════════════════ */}
      <section id="stores" className="py-20 bg-white">
        <div className="container">
          <FadeIn>
            <SectionTitle
              en="STORE GUIDE"
              ko="매장 안내"
              sub="다양한 이들과 함께 즐길 수 있는 공간, 가까운 쌍교를 찾아보세요."
            />
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* 매장 탭 */}
            <FadeIn delay={0.1}>
              <div className="space-y-2">
                {STORES.map((s, i) => (
                  <button
                    key={s.name}
                    onClick={() => setActiveStore(i)}
                    className={`w-full text-left px-5 py-4 rounded-xl border transition-all duration-200 flex items-center justify-between group
                      ${activeStore === i
                        ? "border-[#C8A96E] bg-[#FAF7F2] shadow-sm"
                        : "border-[#F0F0F0] hover:border-[#C8A96E]/50 hover:bg-[#FAF7F2]/50"
                      }`}
                  >
                    <div>
                      <div className={`font-bold text-[15px] mb-0.5 ${activeStore === i ? "text-[#C8A96E]" : "text-[#222]"}`}>{s.name}</div>
                      <div className="text-[12px] text-[#888] flex items-center gap-1">
                        <MapPin size={11} /> {s.addr}
                      </div>
                    </div>
                    <ChevronRight size={16} className={`transition-transform duration-200 ${activeStore === i ? "text-[#C8A96E] translate-x-1" : "text-[#CCC]"}`} />
                  </button>
                ))}
              </div>
            </FadeIn>

            {/* 매장 상세 */}
            <FadeIn delay={0.2}>
              <div className="bg-[#FAFAF8] rounded-2xl p-7 border border-[#F0F0F0] sticky top-24">
                <h3 className="text-xl font-bold text-[#1A1A1A] font-['Noto_Serif_KR'] mb-5">쌍교숯불갈비 {STORES[activeStore].name}</h3>
                <div className="space-y-4">
                  {[
                    { icon: <MapPin size={16} />, label: "주소", value: STORES[activeStore].addr },
                    { icon: <Phone size={16} />, label: "전화", value: STORES[activeStore].tel },
                    { icon: <Clock size={16} />, label: "영업시간", value: `${STORES[activeStore].hours} (주문마감 20:20)` },
                    { icon: <Flame size={16} />, label: "휴무", value: STORES[activeStore].holiday },
                  ].map((row) => (
                    <div key={row.label} className="flex gap-3">
                      <span className="text-[#C8A96E] mt-0.5 flex-shrink-0">{row.icon}</span>
                      <div>
                        <span className="text-[11px] font-bold text-[#999] uppercase tracking-wide font-['Montserrat']">{row.label}</span>
                        <p className="text-[14px] text-[#333] mt-0.5">{row.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex gap-2.5">
                  <a href={`https://ssangkyomall.com/store/store${activeStore + 1}.html`} target="_blank" rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 py-3 text-[13px] font-semibold text-[#444] border border-[#DDD] rounded-xl hover:border-[#C8A96E] hover:text-[#C8A96E] transition-all duration-150">
                    <MapPin size={14} /> 길찾기
                  </a>
                  <a href="https://ssangkyomall.com/category/%EC%A0%84%EC%B2%B4%EC%83%81%ED%92%88/25/" target="_blank" rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 py-3 text-[13px] font-semibold text-white bg-[#1A1A1A] rounded-xl hover:bg-[#C8A96E] transition-all duration-200">
                    <ShoppingBag size={14} /> 온라인 주문
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          FOOTER
      ════════════════════════════════ */}
      <footer className="bg-[#111] text-white">
        <div className="container py-14">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            <div className="md:col-span-2">
              <img src="https://ssangkyomall.com/Foxsens/images/logo.png" alt="쌍교숯불갈비" className="h-10 w-auto mb-4 brightness-0 invert" />
              <p className="text-[13px] text-white/50 leading-relaxed mb-4 max-w-xs">
                25년 전통의 쌍교숯불갈비. 사람과 사람을 잇는 든든한 다리가 되겠습니다.
              </p>
              <div className="text-[13px] text-white/40 space-y-1">
                <p>(주)쌍교프라임 · 대표자: 송선희</p>
                <p>사업자등록번호: 396-86-00884</p>
                <p>광주광역시 북구 양일로 137-17 (양산동)</p>
              </div>
            </div>
            <div>
              <h4 className="text-[12px] font-bold tracking-widest text-[#C8A96E] uppercase font-['Montserrat'] mb-4">쇼핑</h4>
              <ul className="space-y-2 text-[13px] text-white/50">
                {["전체상품", "베스트", "돼지갈비", "삼겹살", "떡갈비", "밀키트/완제품", "선물세트"].map((t) => (
                  <li key={t}><a href="#shop" className="hover:text-[#C8A96E] transition-colors">{t}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-[12px] font-bold tracking-widest text-[#C8A96E] uppercase font-['Montserrat'] mb-4">고객센터</h4>
              <div className="text-[22px] font-bold text-white mb-1 font-['Montserrat']">070-4206-5900</div>
              <p className="text-[12px] text-white/40 mb-4">평일 09:00 ~ 18:00<br />점심시간 12:00 ~ 13:00<br />주말 및 공휴일 휴무</p>
              <a href="mailto:ssangkyo_m@naver.com" className="inline-flex items-center gap-1.5 text-[12px] text-[#C8A96E] border border-[#C8A96E]/30 px-3 py-2 rounded-lg hover:bg-[#C8A96E]/10 transition-colors">
                이메일 문의하기
              </a>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-[12px] text-white/30">COPYRIGHT © 쌍교숯불갈비, ALL RIGHTS RESERVED.</p>
            <div className="flex gap-4 text-[12px] text-white/30">
              {["회사소개", "개인정보처리방침", "이용약관"].map((t) => (
                <a key={t} href="#" className="hover:text-white/60 transition-colors">{t}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
