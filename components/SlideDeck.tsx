"use client";

import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Banknote,
  Bookmark,
  Bot,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  Dumbbell,
  Globe,
  GraduationCap,
  Heart,
  Languages,
  LayoutGrid,
  Linkedin,
  Lock,
  Mail,
  Maximize2,
  PiggyBank,
  Rocket,
  RotateCcw,
  Star,
  TrendingUp,
  Users,
  X,
  Zap,
} from "lucide-react";

const SLIDES = [
  { id: 0, title: "01. Cover", url: "https://giathuc.dev/movie-of-my-life", tab: -1 },
  { id: 1, title: "02. Quá khứ", url: "https://giathuc.dev/tap-1-qua-khu", tab: 1 },
  { id: 2, title: "03. Hiện tại", url: "https://giathuc.dev/tap-2-hien-tai", tab: 2 },
  { id: 3, title: "04. Tương lai", url: "https://giathuc.dev/tap-3-tuong-lai", tab: 3 },
  { id: 4, title: "05. Mục tiêu", url: "https://giathuc.dev/tuong-lai/muc-tieu", tab: 3 },
  { id: 5, title: "06. Sơ đồ SMART", url: "https://giathuc.dev/tuong-lai/smart-goal", tab: 3 },
  { id: 6, title: "07. Lộ trình 6 kỳ", url: "https://giathuc.dev/tuong-lai/lo-trinh-6-ky", tab: 3 },
  { id: 7, title: "08. Live Sprint", url: "https://giathuc.dev/tuong-lai/current-sprint", tab: 3 },
  { id: 8, title: "09. Gia đình & AI", url: "https://giathuc.dev/tuong-lai/gia-tri-song", tab: 3 },
  { id: 9, title: "10. Credits", url: "https://giathuc.dev/credits", tab: 3 },
];

const PHASE_DETAILS: Record<number, { title: string; body: string }> = {
  1: {
    title: "Giai đoạn 1 (Kỳ 1 – 2): Website Portfolio",
    body: "Xây dựng hoàn chỉnh Website Portfolio cá nhân chuẩn UX/UI, tối ưu tốc độ tải trang (Core Web Vitals) và cấu trúc dự án bài bản để làm nền tảng trưng bày.",
  },
  2: {
    title: "Giai đoạn 2 (Kỳ 3 – 4): Sản phẩm Demo thực tế",
    body: "Phát triển các ứng dụng Web, công cụ tự động hóa và tích hợp AI thực tế để đưa lên Portfolio làm minh chứng năng lực.",
  },
  3: {
    title: "Giai đoạn 3 (Kỳ 5 – 6): SEO & Personal Branding",
    body: "Triển khai SEO kỹ thuật cho website, tối ưu từ khóa và xây dựng thương hiệu cá nhân giúp thu hút khách hàng Freelance chất lượng.",
  },
};

export default function SlideDeck() {
  const [current, setCurrent] = useState(0);
  const [showProfile, setShowProfile] = useState(false);
  const [showOverview, setShowOverview] = useState(false);
  const [activePhase, setActivePhase] = useState<number | null>(null);

  const goTo = (index: number) => {
    setCurrent(Math.max(0, Math.min(SLIDES.length - 1, index)));
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const modalOpen = showProfile || showOverview || activePhase !== null;
      if (e.key === "Escape") {
        setShowProfile(false);
        setShowOverview(false);
        setActivePhase(null);
        return;
      }
      if (modalOpen) return;
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        setCurrent((c) => Math.min(SLIDES.length - 1, c + 1));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setCurrent((c) => Math.max(0, c - 1));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showProfile, showOverview, activePhase]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const activeSlide = SLIDES[current];

  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      {/* Browser Chrome — Menu limited to 3 items */}
      <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-900/95 backdrop-blur px-4 sm:px-8 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="hidden sm:flex items-center gap-1.5 shrink-0">
              <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-400 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
            </div>
            <button
              type="button"
              onClick={() => goTo(0)}
              className="flex items-center gap-2 bg-slate-800/90 hover:bg-slate-800 border border-slate-700/80 rounded-full px-4 py-1.5 text-sm font-mono text-sky-300 truncate max-w-xs sm:max-w-md transition"
            >
              <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="truncate">{activeSlide.url}</span>
            </button>
          </div>

          <nav className="flex items-center gap-1.5 bg-slate-800/70 p-1 rounded-full border border-slate-700/60">
            {[
              { label: "01. Quá khứ", idx: 1 },
              { label: "02. Hiện tại", idx: 2 },
              { label: "03. Tương lai", idx: 3 },
            ].map((item) => {
              const isActive = activeSlide.tab === item.idx;
              return (
                <button
                  key={item.idx}
                  type="button"
                  onClick={() => goTo(item.idx)}
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold transition whitespace-nowrap ${
                    isActive
                      ? "bg-sky-600 text-white"
                      : "text-slate-300 hover:text-white hover:bg-slate-700/70"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => goTo(current - 1)}
              disabled={current === 0}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition disabled:opacity-35"
              title="Slide trước"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setShowOverview(true)}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-mono font-semibold text-slate-200 transition"
            >
              {current + 1} / {SLIDES.length}
            </button>
            <button
              type="button"
              onClick={() => goTo(current + 1)}
              disabled={current === SLIDES.length - 1}
              className="p-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white transition disabled:opacity-35"
              title="Slide tiếp"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition"
              title="Toàn màn hình"
            >
              <Maximize2 className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="w-full h-1 bg-slate-800 mt-2.5 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-sky-400 to-indigo-500 transition-all duration-300"
            style={{ width: `${((current + 1) / SLIDES.length) * 100}%` }}
          />
        </div>
      </header>

      {/* Main Slide Stage */}
      <main className="relative flex-1 flex items-center justify-center">
        {current === 0 && (
          <section className="w-full min-h-[calc(100vh-72px)] bg-slate-950 text-white flex items-center bg-grid-pattern">
            <div className="max-w-7xl mx-auto w-full px-6 sm:px-12 py-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 space-y-6">
                <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-300 text-sm font-semibold tracking-wide">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse" />
                  PDP102.03 • GV: THẦY VŨ HỒNG ÂN
                </div>

                <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight leading-[1.03]">
                  Xin chào,
                  <br />
                  tôi là Web
                  <br />
                  <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
                    Developer.
                  </span>
                </h1>

                <p className="text-base sm:text-xl text-slate-300 leading-relaxed max-w-lg">
                  <strong className="text-white">Nguyễn Hoàng Gia Thức (PS53214)</strong> — 5+ năm thực chiến Frontend (React, Next.js), đang hoàn thiện bằng FPT Polytechnic để bứt phá lên Tech Lead.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <button
                    type="button"
                    onClick={() => goTo(1)}
                    className="btn-cta inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-sky-600 hover:bg-sky-500 text-white text-base font-bold shadow-lg shadow-sky-500/25"
                  >
                    Khám phá hành trình <ArrowRight className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowProfile(true)}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-base font-semibold transition"
                  >
                    Hồ sơ nhanh
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-12 gap-5">
                <div className="col-span-12 sm:col-span-6 bg-slate-900/90 border border-slate-800 rounded-3xl p-5 flex flex-col justify-between card-hover">
                  <div>
                    <div className="font-bold text-white text-xl">Bộ phim cuộc đời</div>
                    <div className="text-sm text-slate-400 mt-1">Củ Chi, TP. Hồ Chí Minh • FPL</div>
                  </div>
                  <div className="relative my-4 rounded-2xl overflow-hidden border border-slate-800">
                    <img src="/images/past.jpg" alt="Workspace" className="w-full h-40 object-cover" />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-xs font-bold text-white">
                      <Zap className="w-3.5 h-3.5 text-sky-400" /> SENIOR FRONTEND
                    </span>
                    <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-sky-500/15 border border-sky-500/30 text-xs font-bold text-sky-300">
                      5+ NĂM • ISTJ
                    </span>
                  </div>
                </div>

                <div className="col-span-12 sm:col-span-6 rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 card-hover">
                  <img src="/images/portrait.jpg" alt="Nguyễn Hoàng Gia Thức" className="w-full h-80 sm:h-full max-h-[350px] object-cover" />
                </div>

                <div className="col-span-12 sm:col-span-7 rounded-3xl bg-gradient-to-br from-sky-600 via-indigo-600 to-violet-600 p-6 flex flex-col justify-between text-white shadow-lg card-hover">
                  <p className="text-sm sm:text-base font-medium text-sky-100 leading-snug">
                    Những môi trường thực chiến
                    <br />
                    đã rèn giũa bản lĩnh nghề nghiệp
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-4 font-extrabold text-base sm:text-lg tracking-tight">
                    <span>VieON</span>
                    <span className="text-white/50">•</span>
                    <span>DatVietVAC</span>
                    <span className="text-white/50">•</span>
                    <span>Shopee</span>
                    <span className="text-white/50">•</span>
                    <span>GHTK</span>
                  </div>
                </div>

                <div className="col-span-12 sm:col-span-5 grid grid-cols-3 gap-3.5 place-items-center">
                  <button type="button" onClick={() => goTo(1)} title="React / Next.js" className="w-16 h-16 rounded-full bg-slate-900 border border-slate-800 hover:border-sky-400 flex items-center justify-center text-sm font-bold text-sky-400 transition card-hover">React</button>
                  <a href="https://www.linkedin.com/in/giathuc/" target="_blank" rel="noopener noreferrer" title="LinkedIn" className="w-16 h-16 rounded-full bg-slate-900 border border-slate-800 hover:border-sky-400 flex items-center justify-center text-sky-400 transition card-hover">
                    <Linkedin className="w-6 h-6" />
                  </a>
                  <button type="button" onClick={() => goTo(3)} title="Tương lai Tech Lead" className="w-16 h-16 rounded-full bg-slate-900 border border-slate-800 hover:border-indigo-400 flex items-center justify-center text-indigo-400 transition card-hover">
                    <Rocket className="w-6 h-6" />
                  </button>
                  <button type="button" onClick={() => goTo(5)} title="Sơ đồ SMART" className="w-16 h-16 rounded-full bg-slate-900 border border-slate-800 hover:border-emerald-400 flex items-center justify-center text-xs font-bold text-emerald-400 transition card-hover">SMART</button>
                  <button type="button" onClick={() => goTo(6)} title="Lộ trình 6 kỳ FPL" className="w-16 h-16 rounded-full bg-slate-900 border border-slate-800 hover:border-sky-400 flex items-center justify-center text-sm font-bold text-slate-200 transition card-hover">FPL</button>
                  <button type="button" onClick={() => goTo(7)} title="AI & Automation" className="w-16 h-16 rounded-full bg-slate-900 border border-slate-800 hover:border-violet-400 flex items-center justify-center text-violet-400 transition card-hover">
                    <Bot className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {current === 1 && (
          <section className="w-full min-h-[calc(100vh-72px)] bg-slate-50 text-slate-900 flex items-center">
            <div className="max-w-7xl mx-auto w-full px-6 sm:px-12 py-8 space-y-7">
              <div>
                <p className="text-sm sm:text-base font-bold tracking-wider uppercase text-sky-600">Tập 1 • Sơ lược quá khứ</p>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 mt-1">Thực chiến 5 năm, thiếu một mảnh ghép</h2>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6">
                  <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 card-hover">
                    <img src="/images/past.jpg" alt="Frontend Workspace" className="w-full h-80 sm:h-[430px] object-cover" />
                  </div>
                </div>
                <div className="lg:col-span-6 space-y-5">
                  <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-start gap-4 card-hover">
                    <div className="w-14 h-14 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                      <Code2 className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">5+ Năm Frontend & App Dev</h3>
                      <p className="text-base text-slate-600 mt-1">React, Next.js, TypeScript • VieON (DatVietVAC), AEYES, Nami, LOFIVN.</p>
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-start gap-4 card-hover">
                    <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                      <Award className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">Bứt phá đa lĩnh vực</h3>
                      <p className="text-base text-slate-600 mt-1">Nhân viên xuất sắc tháng/quý tại Shopee • Chăm sóc B2B GHTK • ISTJ.</p>
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl p-5 border border-rose-200/80 shadow-sm flex items-start gap-4 card-hover">
                    <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                      <AlertTriangle className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">Rào cản bằng cấp (2018–2021)</h3>
                      <p className="text-base text-slate-600 mt-1">Bỏ dở ĐH Mở TP.HCM → Thiếu bằng chính quy cản trở cơ hội lên quản lý.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {current === 2 && (
          <section className="w-full min-h-[calc(100vh-72px)] bg-slate-50 text-slate-900 flex items-center">
            <div className="max-w-7xl mx-auto w-full px-6 sm:px-12 py-8 space-y-7">
              <div>
                <p className="text-sm sm:text-base font-bold tracking-wider uppercase text-sky-600">Tập 2 • Sơ lược hiện tại</p>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 mt-1">Tuổi 27: Nâng cấp bản thân từ gốc</h2>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-5 order-2 lg:order-1">
                  <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-start gap-4 card-hover">
                    <div className="w-14 h-14 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                      <GraduationCap className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">FPT Polytechnic (2 năm / 6 kỳ)</h3>
                      <p className="text-base text-slate-600 mt-1">Chương trình thực tế, thời gian ngắn gọn nhất để lấy bằng chính quy.</p>
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-start gap-4 card-hover">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                      <Dumbbell className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">Thói quen kỷ luật mỗi ngày</h3>
                      <p className="text-base text-slate-600 mt-1">Tiếng Anh (Duolingo) • Đọc sách • Tập luyện (94kg → 105kg).</p>
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-start gap-4 card-hover">
                    <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                      <Compass className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">Tư duy &quot;Ích kỷ&quot; tích cực</h3>
                      <p className="text-base text-slate-600 mt-1">Đầu tư bản thân vững vàng trước để làm chỗ dựa cho gia đình tại Củ Chi.</p>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-6 order-1 lg:order-2">
                  <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 card-hover">
                    <img src="/images/present.jpg" alt="Daily Habits" className="w-full h-80 sm:h-[430px] object-cover" />
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {current === 3 && (
          <section className="w-full min-h-[calc(100vh-72px)] bg-slate-950 text-white flex items-center">
            <div className="max-w-7xl mx-auto w-full px-6 sm:px-12 py-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-6">
                <span className="inline-block px-4 py-1.5 rounded-full bg-sky-600 text-white text-sm font-bold tracking-wider">
                  TRỌNG TÂM • TẬP 3
                </span>
                <h2 className="text-5xl sm:text-7xl font-extrabold tracking-tight leading-tight">
                  TÔI CỦA
                  <br />
                  <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">TƯƠNG LAI</span>
                </h2>
                <p className="text-lg sm:text-2xl font-semibold text-sky-300">
                  Nâng cấp vị thế • Dẫn dắt đội ngũ • Kiến tạo giá trị bền vững
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <span className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm font-semibold text-slate-200">
                    Khá+ FPL
                  </span>
                  <span className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm font-semibold text-slate-200">
                    Tech Lead / PO
                  </span>
                  <span className="px-4 py-2 rounded-xl bg-indigo-600 text-sm font-semibold text-white">
                    70M–100M / tháng
                  </span>
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => goTo(4)}
                    className="btn-cta inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-base font-semibold"
                  >
                    Xem lộ trình chi tiết <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="lg:col-span-6">
                <div className="rounded-3xl overflow-hidden border border-slate-800 shadow-2xl card-hover">
                  <img src="/images/future.jpg" alt="Tech Lead Architecture" className="w-full h-80 sm:h-[440px] object-cover" />
                </div>
              </div>
            </div>
          </section>
        )}

        {current === 4 && (
          <section className="w-full min-h-[calc(100vh-72px)] bg-slate-50 text-slate-900 flex items-center">
            <div className="max-w-7xl mx-auto w-full px-6 sm:px-12 py-8 space-y-7">
              <div>
                <p className="text-sm sm:text-base font-bold tracking-wider uppercase text-sky-600">Tập 3 • Định hướng 3–5 năm</p>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 mt-1">Mục tiêu học tập & Lộ trình sự nghiệp</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm card-hover">
                  <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center mb-4">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div className="text-4xl font-extrabold text-sky-600">Loại Khá+</div>
                  <div className="text-lg font-bold text-slate-900 mt-1.5">Tốt nghiệp FPL (2 năm / 6 kỳ)</div>
                  <p className="text-sm text-slate-500 mt-1">Hoàn thiện bằng chính quy tối ưu</p>
                </div>
                <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm card-hover">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                    <Rocket className="w-6 h-6" />
                  </div>
                  <div className="text-4xl font-extrabold text-indigo-600">Tech Lead</div>
                  <div className="text-lg font-bold text-slate-900 mt-1.5">Hoặc Product Owner (3–5 năm)</div>
                  <p className="text-sm text-slate-500 mt-1">Dẫn dắt đội ngũ & kiến trúc hệ thống</p>
                </div>
                <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm card-hover">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                    <Banknote className="w-6 h-6" />
                  </div>
                  <div className="text-4xl font-extrabold text-emerald-600">70M – 100M</div>
                  <div className="text-lg font-bold text-slate-900 mt-1.5">Thu nhập kỳ vọng / tháng</div>
                  <p className="text-sm text-slate-500 mt-1">Mục tiêu 70 triệu VNĐ & dài hạn 100M</p>
                </div>
              </div>
              <div className="bg-sky-50/90 border border-sky-200/70 rounded-3xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold tracking-wider text-sky-700 uppercase">Lộ trình chuyển hóa vị thế</span>
                  <button
                    type="button"
                    onClick={() => goTo(5)}
                    className="text-sm font-semibold text-sky-700 hover:text-sky-900 inline-flex items-center gap-1"
                  >
                    Xem sơ đồ SMART <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="bg-white rounded-2xl p-5 border border-slate-200/70 card-hover">
                    <div className="text-xs font-bold text-indigo-600">HIỆN TẠI</div>
                    <div className="text-lg font-bold text-slate-900 mt-1">Senior Frontend (5+ năm)</div>
                    <div className="text-sm text-slate-500 mt-1">Thực chiến vững, học FPL</div>
                  </div>
                  <div className="bg-white rounded-2xl p-5 border border-slate-200/70 card-hover">
                    <div className="text-xs font-bold text-indigo-600">2 NĂM TỚI</div>
                    <div className="text-lg font-bold text-slate-900 mt-1">Tốt nghiệp FPL (Khá+)</div>
                    <div className="text-sm text-slate-500 mt-1">Đủ bằng chính quy</div>
                  </div>
                  <div className="bg-white rounded-2xl p-5 border border-slate-200/70 card-hover">
                    <div className="text-xs font-bold text-indigo-600">3–5 NĂM TỚI</div>
                    <div className="text-lg font-bold text-slate-900 mt-1">Tech Lead / PO</div>
                    <div className="text-sm text-slate-500 mt-1">Quản lý • 70M–100M/th</div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {current === 5 && (
          <section className="w-full min-h-[calc(100vh-72px)] bg-slate-50 text-slate-900 flex items-center">
            <div className="max-w-7xl mx-auto w-full px-6 sm:px-12 py-8 space-y-7">
              <div>
                <p className="text-sm sm:text-base font-bold tracking-wider uppercase text-sky-600">Tập 3 • Mô hình SMART</p>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 mt-1">Sơ đồ SMART: Hiện thực hóa mục tiêu</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {[
                  { l: "S", en: "Specific", vi: "Cụ thể", bar: "bg-sky-600", txt: "text-sky-600", desc: "Tốt nghiệp Khá+ FPL & đạt vị trí Tech Lead / PO." },
                  { l: "M", en: "Measurable", vi: "Đo lường", bar: "bg-indigo-500", txt: "text-indigo-600", desc: "Thu nhập 70M–100M/th • Tích lũy 15tr / 3–4 tháng." },
                  { l: "A", en: "Achievable", vi: "Khả thi", bar: "bg-emerald-600", txt: "text-emerald-600", desc: "Nền tảng 5+ năm Dev (VieON) & kỷ luật ISTJ." },
                  { l: "R", en: "Relevant", vi: "Phù hợp", bar: "bg-amber-600", txt: "text-amber-600", desc: "Đúng ngành Web • Tự chủ tài chính & chăm sóc mẹ." },
                  { l: "T", en: "Time-bound", vi: "Thời hạn", bar: "bg-rose-600", txt: "text-rose-600", desc: "2 năm (6 kỳ) xong FPL • 3–5 năm lên Tech Lead." },
                ].map((item) => (
                  <div key={item.l} className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm text-center card-hover">
                    <div className={`h-2 rounded-full ${item.bar} mb-5`} />
                    <div className={`w-16 h-16 mx-auto rounded-2xl ${item.bar} text-white text-3xl font-extrabold flex items-center justify-center shadow`}>
                      {item.l}
                    </div>
                    <div className="text-lg font-bold text-slate-900 mt-4">{item.en}</div>
                    <div className={`text-sm font-bold ${item.txt}`}>{item.vi}</div>
                    <p className="text-sm text-slate-600 mt-2.5">{item.desc}</p>
                  </div>
                ))}
              </div>
              <div className="bg-sky-50 border border-sky-200/70 rounded-2xl px-6 py-4 flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-sky-600 shrink-0" />
                <p className="text-base font-semibold text-slate-800">
                  S → M → A → R → T: Mục tiêu rõ ràng, có con số đo lường và lộ trình thời gian cụ thể.
                </p>
              </div>
            </div>
          </section>
        )}

        {current === 6 && (
          <section className="w-full min-h-[calc(100vh-72px)] bg-slate-50 text-slate-900 flex items-center">
            <div className="max-w-7xl mx-auto w-full px-6 sm:px-12 py-8 space-y-7">
              <div>
                <p className="text-sm sm:text-base font-bold tracking-wider uppercase text-sky-600">Tập 3 • Action Plan tại FPL</p>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 mt-1">Lộ trình 6 kỳ xây dựng thương hiệu cá nhân</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { id: 1, tag: "GIAI ĐOẠN 1", sem: "Kỳ 1 – 2", title: "Website Portfolio", desc: "Xây dựng hoàn chỉnh trang Portfolio cá nhân chuẩn UX/UI và hiệu năng.", bar: "bg-sky-600", badge: "bg-sky-50 text-sky-700", icon: <Globe className="w-7 h-7" /> },
                  { id: 2, tag: "GIAI ĐOẠN 2", sem: "Kỳ 3 – 4", title: "Sản phẩm Demo", desc: "Phát triển nhiều sản phẩm thực tế (AI/Web) để trưng bày trên Portfolio.", bar: "bg-indigo-500", badge: "bg-indigo-50 text-indigo-700", icon: <Rocket className="w-7 h-7" /> },
                  { id: 3, tag: "GIAI ĐOẠN 3", sem: "Kỳ 5 – 6", title: "SEO & Personal Brand", desc: "Chạy SEO cho website, xây dựng thương hiệu cá nhân thu hút khách Freelance.", bar: "bg-emerald-600", badge: "bg-emerald-50 text-emerald-700", icon: <TrendingUp className="w-7 h-7" /> },
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActivePhase(p.id)}
                    className="text-left bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm card-hover"
                  >
                    <div className={`h-2 rounded-full ${p.bar} mb-5`} />
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className={`px-3 py-1 rounded-full ${p.badge}`}>{p.tag}</span>
                      <span className="text-sm text-slate-500">{p.sem}</span>
                    </div>
                    <div className={`w-12 h-12 rounded-2xl ${p.badge} flex items-center justify-center my-4`}>{p.icon}</div>
                    <h3 className="text-2xl font-bold text-slate-900">{p.title}</h3>
                    <p className="text-base text-slate-600 mt-2">{p.desc}</p>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-sky-600 mt-4">
                      Xem chi tiết <ChevronRight className="w-4 h-4" />
                    </span>
                  </button>
                ))}
              </div>
              <div className="bg-slate-900 text-white rounded-2xl px-6 py-4 flex items-center gap-3">
                <Zap className="w-6 h-6 text-sky-400 shrink-0" />
                <p className="text-base font-semibold">
                  Tư duy Web Dev: Biến mỗi kỳ học thành một phiên bản nâng cấp của chính sản phẩm giathuc.dev.
                </p>
              </div>
            </div>
          </section>
        )}

        {current === 7 && (
          <section className="w-full min-h-[calc(100vh-72px)] bg-slate-50 text-slate-900 flex items-center">
            <div className="max-w-7xl mx-auto w-full px-6 sm:px-12 py-8 space-y-7">
              <div>
                <p className="text-sm sm:text-base font-bold tracking-wider uppercase text-sky-600">Tập 3 • Live Sprint</p>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 mt-1">3 việc đang thực hiện ngay lúc này</h2>
              </div>
              <div className="space-y-5">
                {[
                  { n: "01", title: "Tiếng Anh mỗi ngày", desc: "Phản xạ giao tiếp & từ vựng chuyên ngành cho công việc, thuyết trình.", bg: "bg-sky-600", iconBg: "bg-sky-50 text-sky-600", icon: <Languages className="w-7 h-7" /> },
                  { n: "02", title: "Tích lũy 15 triệu / 3–4 tháng", desc: "Kỷ luật tài chính ngắn hạn để tự chủ 100% học phí tại FPL.", bg: "bg-emerald-600", iconBg: "bg-emerald-50 text-emerald-600", icon: <PiggyBank className="w-7 h-7" /> },
                  { n: "03", title: "Dự án công nghệ cá nhân", desc: "Phát triển công cụ tự động hóa & ứng dụng AI/Web thực tế.", bg: "bg-indigo-500", iconBg: "bg-indigo-50 text-indigo-600", icon: <Bot className="w-7 h-7" /> },
                ].map((s) => (
                  <div
                    key={s.n}
                    className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-sm flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 card-hover"
                  >
                    <div className="flex items-center gap-5">
                      <div className={`w-14 h-14 rounded-2xl ${s.bg} text-white font-extrabold text-xl flex items-center justify-center shrink-0`}>
                        {s.n}
                      </div>
                      <div className={`w-12 h-12 rounded-2xl ${s.iconBg} flex items-center justify-center shrink-0`}>{s.icon}</div>
                      <div>
                        <h3 className="font-bold text-slate-900 text-xl sm:text-2xl">{s.title}</h3>
                        <p className="text-base text-slate-600 mt-0.5">{s.desc}</p>
                      </div>
                    </div>
                    <span className="px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-sm font-bold shrink-0">● In Progress</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {current === 8 && (
          <section className="w-full min-h-[calc(100vh-72px)] bg-slate-50 text-slate-900 flex items-center">
            <div className="max-w-7xl mx-auto w-full px-6 sm:px-12 py-8 space-y-7">
              <div>
                <p className="text-sm sm:text-base font-bold tracking-wider uppercase text-sky-600">Tập 3 • Ngoài những dòng Code</p>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 mt-1">Gia đình là gốc rễ, cộng đồng là lan tỏa</h2>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6">
                  <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 card-hover">
                    <img src="/images/family.jpg" alt="Gia đình tại Củ Chi" className="w-full h-80 sm:h-[430px] object-cover" />
                  </div>
                </div>
                <div className="lg:col-span-6 space-y-6">
                  <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm card-hover">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                        <Heart className="w-7 h-7" />
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900">Báo hiếu gia đình tại Củ Chi</h3>
                    </div>
                    <p className="text-base sm:text-lg text-slate-600 mt-3.5 leading-relaxed">
                      Sống tại quê nhà, trực tiếp ở bên cạnh đồng hành và chăm sóc mẹ (sinh năm 1975) trong cuộc sống hàng ngày.
                    </p>
                  </div>
                  <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm card-hover">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                        <Users className="w-7 h-7" />
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900">Chia sẻ tri thức Code & AI</h3>
                    </div>
                    <p className="text-base sm:text-lg text-slate-600 mt-3.5 leading-relaxed">
                      Tham gia các nhóm chat, cộng đồng nhỏ để hướng dẫn kiến thức lập trình và ứng dụng công cụ AI cho mọi người.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {current === 9 && (
          <section className="w-full min-h-[calc(100vh-72px)] bg-slate-950 text-white flex items-center">
            <div className="max-w-5xl mx-auto w-full px-6 sm:px-12 py-10 text-center space-y-8">
              <span className="inline-block px-5 py-2 rounded-full bg-slate-900 border border-sky-500/30 text-sky-400 text-sm font-bold tracking-wider">
                END CREDITS • CẢM ƠN ĐÃ LẮNG NGHE
              </span>
              <blockquote className="text-3xl sm:text-5xl font-extrabold leading-snug text-white">
                &quot;Kinh nghiệm giúp đi nhanh, nền tảng vững giúp đi xa — và gia đình là lý do để không ngừng tiến bước.&quot;
              </blockquote>
              <div className="w-44 h-1 bg-sky-500 mx-auto rounded-full" />
              <div className="flex flex-wrap justify-center gap-3.5 pt-2">
                <span className="px-5 py-2.5 rounded-full bg-slate-900 border border-slate-700 text-base font-medium text-slate-200">
                  Nguyễn Hoàng Gia Thức
                </span>
                <span className="px-5 py-2.5 rounded-full bg-slate-900 border border-slate-700 text-base font-semibold text-sky-400">
                  PS53214 • PDP102.03
                </span>
                <a
                  href="https://www.linkedin.com/in/giathuc/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cta inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-sky-600 hover:bg-sky-500 text-white text-base font-semibold"
                >
                  <Linkedin className="w-5 h-5" /> linkedin.com/in/giathuc
                </a>
              </div>
              <div className="pt-3 flex justify-center gap-4">
                <button
                  type="button"
                  onClick={() => goTo(0)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-sm font-semibold text-slate-300 transition"
                >
                  <RotateCcw className="w-4 h-4" /> Xem lại từ đầu
                </button>
                <button
                  type="button"
                  onClick={() => setShowOverview(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-sm font-semibold text-slate-300 transition"
                >
                  <LayoutGrid className="w-4 h-4" /> Tổng quan 10 Slide
                </button>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Profile Card Modal */}
      {showProfile && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-[380px] rounded-[34px] p-2 bg-white/95 shadow-2xl">
            <div className="relative h-[520px] rounded-[28px] overflow-hidden bg-slate-900">
              <img src="/images/portrait.jpg" alt="Nguyễn Hoàng Gia Thức" className="w-full h-full object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-transparent" />

              <button
                type="button"
                onClick={() => setShowProfile(false)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-950/60 hover:bg-slate-950/90 text-white flex items-center justify-center backdrop-blur transition"
                title="Đóng"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute inset-x-0 bottom-0 p-6 text-white space-y-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-2xl font-extrabold tracking-tight">Gia Thức</h3>
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-sky-500 text-white">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                  </div>
                  <p className="text-sm text-slate-200 mt-1.5 leading-relaxed">
                    Senior Frontend Engineer (5+ năm) chuyên React, Next.js — kỷ luật ISTJ, hướng tới Tech Lead.
                  </p>
                </div>

                <div className="grid grid-cols-3 divide-x divide-white/20 py-1 text-center">
                  <div className="px-2">
                    <div className="text-lg font-extrabold flex items-center justify-center gap-1">
                      5+ <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    </div>
                    <div className="text-xs text-slate-300">Kinh nghiệm</div>
                  </div>
                  <div className="px-2">
                    <div className="text-lg font-extrabold">VieON</div>
                    <div className="text-xs text-slate-300">Dự án lớn</div>
                  </div>
                  <div className="px-2">
                    <div className="text-lg font-extrabold">PS53214</div>
                    <div className="text-xs text-slate-300">FPT Poly</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <a
                    href="https://www.linkedin.com/in/giathuc/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-4 rounded-full bg-white hover:bg-slate-100 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition"
                  >
                    <Mail className="w-4 h-4" /> Kết nối LinkedIn
                  </a>
                  <button
                    type="button"
                    onClick={() => setShowProfile(false)}
                    className="w-12 h-12 rounded-full bg-slate-800/80 hover:bg-slate-700 border border-white/20 text-white flex items-center justify-center backdrop-blur transition"
                    title="Lưu & Đóng"
                  >
                    <Bookmark className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Phase Detail Modal */}
      {activePhase !== null && PHASE_DETAILS[activePhase] && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-3xl max-w-lg w-full p-7 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-900">{PHASE_DETAILS[activePhase].title}</h3>
              <button type="button" onClick={() => setActivePhase(null)} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-base text-slate-600 leading-relaxed">{PHASE_DETAILS[activePhase].body}</p>
            <div className="pt-2 flex justify-end">
              <button type="button" onClick={() => setActivePhase(null)} className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold">
                Đã hiểu
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Overview Modal */}
      {showOverview && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 text-white rounded-3xl max-w-3xl w-full p-6 space-y-4 shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-sky-400">Tổng quan 10 Slide</h3>
              <button type="button" onClick={() => setShowOverview(false)} className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {SLIDES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    goTo(s.id);
                    setShowOverview(false);
                  }}
                  className={`p-3 rounded-xl border text-left text-xs font-semibold transition ${
                    s.id === current
                      ? "bg-sky-600 border-sky-400 text-white"
                      : "bg-slate-800 border-slate-700 text-slate-200 hover:border-sky-400"
                  }`}
                >
                  {s.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}