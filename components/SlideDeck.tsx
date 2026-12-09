"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Banknote,
  Bot,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  Dumbbell,
  Eye,
  EyeOff,
  FileText,
  Globe,
  GraduationCap,
  Heart,
  Languages,
  LayoutGrid,
  Linkedin,
  Lock,
  Maximize2,
  Minimize2,
  PiggyBank,
  Printer,
  Rocket,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  X,
  Zap,
} from "lucide-react";
import {
  FUTURE_KPIS,
  GAP_MAP,
  LIVE_SPRINTS,
  PAST_TIMELINE,
  PRESENT_PILLARS,
  ROADMAP_PHASES,
  SLIDES,
  SMART_ITEMS,
  SWOT_ITEMS,
} from "@/data/slides";

const ARTBOARD_W = 1600;
const ARTBOARD_H = 900;

function renderTimelineIcon(tone: "sky" | "indigo" | "rose") {
  if (tone === "sky") return <Compass className="w-7 h-7" />;
  if (tone === "indigo") return <Code2 className="w-7 h-7" />;
  return <AlertTriangle className="w-7 h-7" />;
}

function renderPresentIcon(id: string) {
  if (id === "fpl") return <GraduationCap className="w-7 h-7" />;
  if (id === "discipline") return <Dumbbell className="w-7 h-7" />;
  return <Heart className="w-7 h-7" />;
}

function renderKpiIcon(id: "fpl" | "lead" | "income") {
  if (id === "fpl") return <GraduationCap className="w-6 h-6" />;
  if (id === "lead") return <Rocket className="w-6 h-6" />;
  return <Banknote className="w-6 h-6" />;
}

function renderPhaseIcon(id: number) {
  if (id === 1) return <Globe className="w-7 h-7" />;
  if (id === 2) return <Rocket className="w-7 h-7" />;
  return <TrendingUp className="w-7 h-7" />;
}

function renderSprintIcon(id: "lang" | "finance" | "ai") {
  if (id === "lang") return <Languages className="w-7 h-7" />;
  if (id === "finance") return <PiggyBank className="w-7 h-7" />;
  return <Bot className="w-7 h-7" />;
}

function renderSwotIcon(letter: "S" | "W" | "O" | "T") {
  if (letter === "S") return <ShieldCheck className="w-5 h-5" />;
  if (letter === "W") return <AlertCircle className="w-5 h-5" />;
  if (letter === "O") return <Sparkles className="w-5 h-5" />;
  return <AlertTriangle className="w-5 h-5" />;
}

function StageConnector({ tone = "sky" }: { tone?: "sky" | "slate" }) {
  const pill =
    tone === "sky"
      ? "bg-white border-sky-200 text-sky-600 shadow-sm"
      : "bg-white border-slate-200 text-slate-600 shadow-sm";
  return (
    <div className="hidden md:flex items-center justify-center">
      <div className={`w-9 h-9 rounded-full border flex items-center justify-center ${pill}`}>
        <ArrowRight className="w-5 h-5" />
      </div>
    </div>
  );
}

export default function SlideDeck() {
  const [current, setCurrent] = useState(0);
  const [showOverview, setShowOverview] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [blackout, setBlackout] = useState(false);
  const [chromeHidden, setChromeHidden] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const stageRef = useRef<HTMLElement | null>(null);
  const printDeckRef = useRef<HTMLDivElement | null>(null);
  const [stageMetrics, setStageMetrics] = useState<{ scale: number; isDesktop: boolean } | null>(null);

  const goTo = useCallback((index: number) => {
    setCurrent(Math.max(0, Math.min(SLIDES.length - 1, index)));
  }, []);

  const handlePrint = useCallback(async () => {
    try {
      await document.fonts?.ready.catch(() => {});
      const imgs = Array.from(printDeckRef.current?.querySelectorAll("img") ?? []);
      if (imgs.length > 0) {
        await Promise.race([
          Promise.all(
            imgs.map(async (img) => {
              if (!img.complete) {
                await new Promise<void>((resolve) => {
                  img.addEventListener("load", () => resolve(), { once: true });
                  img.addEventListener("error", () => resolve(), { once: true });
                });
              }
              if (typeof img.decode === "function") {
                await img.decode().catch(() => {});
              }
            })
          ),
          new Promise<void>((resolve) => setTimeout(resolve, 2000)),
        ]);
      }
    } catch {
      // Fallback to immediate print if font/image readiness fails
    }
    window.print();
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  // Measure available stage area and scale 1600x900 artboard proportionally
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateScale = () => {
      const rect = el.getBoundingClientRect();
      const isDesktop = window.innerWidth >= 768;
      if (!isDesktop) {
        setStageMetrics({ scale: 1, isDesktop: false });
        return;
      }
      const nextScale = Math.min(rect.width / ARTBOARD_W, rect.height / ARTBOARD_H);
      setStageMetrics({ scale: nextScale > 0 ? nextScale : 1, isDesktop: true });
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    window.addEventListener("resize", updateScale);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateScale);
    };
  }, [chromeHidden]);

  // Read initial #slide-N hash on mount
  useEffect(() => {
    const match = window.location.hash.match(/^#slide-(\d+)$/);
    if (match) {
      const parsed = Number.parseInt(match[1], 10);
      if (parsed >= 1 && parsed <= SLIDES.length) {
        setCurrent(parsed - 1);
      }
    }
  }, []);

  // Keep URL hash in sync with active slide
  useEffect(() => {
    const targetHash = `#slide-${current + 1}`;
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, "", targetHash);
    }
  }, [current]);

  // Auto-hide slim browser chrome when entering fullscreen, restore on exit
  useEffect(() => {
    const onFullscreenChange = () => {
      const fs = Boolean(document.fullscreenElement);
      setIsFullscreen(fs);
      setChromeHidden(fs);
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  // Full presenter & clicker keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;

      if (e.key === "Escape") {
        if (blackout) setBlackout(false);
        if (showOverview) setShowOverview(false);
        if (showNotes) setShowNotes(false);
        return;
      }

      if (e.key === "b" || e.key === "B") {
        e.preventDefault();
        setBlackout((prev) => !prev);
        return;
      }

      if (blackout) return;

      if (e.key === "g" || e.key === "G") {
        e.preventDefault();
        setShowOverview((prev) => !prev);
        return;
      }

      if (e.key === "n" || e.key === "N") {
        e.preventDefault();
        setShowNotes((prev) => !prev);
        return;
      }

      if (e.key === "h" || e.key === "H") {
        e.preventDefault();
        setChromeHidden((prev) => !prev);
        return;
      }

      if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        toggleFullscreen();
        return;
      }

      if (showOverview) return;

      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        setCurrent((c) => Math.min(SLIDES.length - 1, c + 1));
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        setCurrent((c) => Math.max(0, c - 1));
      } else if (e.key === "Home") {
        e.preventDefault();
        setCurrent(0);
      } else if (e.key === "End") {
        e.preventDefault();
        setCurrent(SLIDES.length - 1);
      } else if (e.key === "r" || e.key === "R") {
        e.preventDefault();
        setCurrent(0);
      } else if (/^[1-9]$/.test(e.key)) {
        e.preventDefault();
        goTo(Number.parseInt(e.key, 10) - 1);
      } else if (e.key === "0") {
        e.preventDefault();
        goTo(9);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [blackout, showOverview, showNotes, goTo, toggleFullscreen]);

  const activeSlide = SLIDES[current];
  const isDesktopStage = stageMetrics?.isDesktop ?? true;

  const renderSlide = (slideIndex: number, isPrint = false) => {
    const shellBase = isPrint
      ? "w-[1600px] h-[900px] px-16 py-12 flex flex-col justify-between overflow-hidden"
      : "w-full px-5 py-8 md:w-[1600px] md:h-[900px] md:px-16 md:py-12 flex flex-col justify-between";

    const slideBody = (() => {
      switch (slideIndex) {
      case 0:
        return (
          <section className={`${shellBase} pt-16 md:pt-12 bg-slate-950 text-white bg-grid-pattern justify-center`}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center w-full my-auto">
              <div className="md:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-sky-500/15 border border-sky-400/35 text-sky-300 text-sm md:text-ppt-label font-bold tracking-wide">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse" />
                  PDP102.03 • GV: THẦY VŨ HỒNG ÂN
                </div>

                <h1 className="text-4xl md:text-ppt-h1 font-extrabold tracking-tight">
                  BỘ PHIM
                  <br />
                  <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
                    CUỘC ĐỜI
                  </span>
                </h1>

                <p className="text-lg md:text-ppt-h3 text-slate-200 font-medium max-w-2xl leading-snug">
                  Từ 5+ năm thực chiến Frontend đến hành trình chinh phục vị thế Tech Lead.
                </p>

                <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 md:p-6 max-w-xl space-y-2 ppt-block-dark">
                  <div className="text-xl md:text-ppt-h3 font-bold text-white">Nguyễn Hoàng Gia Thức</div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-base md:text-ppt-body text-slate-300">
                    <span className="font-mono font-semibold text-sky-400">PS52314</span>
                    <span className="text-slate-600">•</span>
                    <span>Phát triển Web — FPT Polytechnic</span>
                  </div>
                </div>

                {!isPrint && (
                  <div className="pt-1 flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() => goTo(1)}
                      className="btn-cta cursor-pointer inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-sky-600 hover:bg-sky-500 text-white text-base md:text-ppt-body font-bold shadow-lg shadow-sky-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      Bắt đầu câu chuyện <ArrowRight className="w-5 h-5" />
                    </button>
                    <span className="text-sm md:text-ppt-label text-slate-400 hidden md:inline">
                      Nhấn <kbd className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-200 font-mono">→</kbd> hoặc <kbd className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-200 font-mono">PgDn</kbd>
                    </span>
                  </div>
                )}
              </div>

              <div className="md:col-span-5">
                <div className="w-full max-w-[430px] mx-auto md:mt-6 space-y-4">
                  <div className="relative w-full aspect-[455/600] rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 ppt-block-dark">
                    <img
                      src="/images/portrait.jpg"
                      alt="Nguyễn Hoàng Gia Thức"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent p-4 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700 text-sm font-bold text-white">
                        <Zap className="w-4 h-4 text-sky-400" /> SENIOR FRONTEND
                      </span>
                      <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-sky-500/20 border border-sky-400/40 text-sm font-bold text-sky-300">
                        5+ NĂM • ISTJ
                      </span>
                    </div>
                  </div>

                  <div className="w-full rounded-3xl bg-gradient-to-br from-sky-600 via-indigo-600 to-violet-600 p-5 text-white ppt-block-accent">
                    <p className="text-sm font-semibold text-sky-100 uppercase tracking-wider">
                      Môi trường thực chiến đã rèn giũa
                    </p>
                    <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 pt-2 font-extrabold text-lg md:text-[19px] tracking-tight whitespace-nowrap">
                      <span>VieON</span>
                      <span className="text-white/50">•</span>
                      <span>DatVietVAC</span>
                      <span className="text-white/50">•</span>
                      <span>Shopee</span>
                      <span className="text-white/50">•</span>
                      <span>GHTK</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );

      case 1:
        return (
          <section className={`${shellBase} bg-[#F4F7FB] text-slate-900`}>
            <header className="shrink-0 pr-36 md:pr-[220px]">
              <p className="text-sm md:text-ppt-eyebrow font-bold uppercase text-sky-700">
                Tập 1 • Sơ lược quá khứ
              </p>
              <h2 className="text-3xl md:text-ppt-h2 font-extrabold text-slate-900 mt-1.5">
                Thực chiến 5 năm, thiếu một mảnh ghép
              </h2>
            </header>

            <div className="mt-6 md:mt-8 flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-10 items-center">
              <div className="md:col-span-6 flex flex-col gap-4">
                <div className="aspect-video w-full rounded-3xl overflow-hidden ppt-block border border-slate-200/90 bg-slate-900">
                  <img src="/images/past.jpg" alt="Không gian làm việc Frontend" className="w-full h-full object-cover" />
                </div>
                <div className="bg-white rounded-2xl px-6 py-4 border border-slate-200/90 ppt-block-sub flex flex-wrap items-center justify-between gap-3">
                  <span className="text-base md:text-ppt-sm font-bold text-slate-800">5+ năm rèn nghề thực chiến</span>
                  <span className="font-mono text-sm md:text-ppt-label font-semibold text-sky-700">
                    React • Next.js • TypeScript
                  </span>
                </div>
              </div>

              <div className="md:col-span-6 relative flex flex-col justify-center gap-4 md:gap-5">
                <div className="hidden md:block absolute left-10 top-12 bottom-12 w-0.5 bg-slate-200" aria-hidden="true" />
                {PAST_TIMELINE.map((item) => {
                  const isConflict = item.tone === "rose";
                  const badgeStyle =
                    item.tone === "sky"
                      ? "bg-sky-600 text-white"
                      : item.tone === "indigo"
                        ? "bg-indigo-600 text-white"
                        : "bg-rose-600 text-white";
                  const periodStyle =
                    item.tone === "sky"
                      ? "bg-sky-100 text-sky-800"
                      : item.tone === "indigo"
                        ? "bg-indigo-100 text-indigo-800"
                        : "bg-rose-100 text-rose-800";

                  return (
                    <div
                      key={item.step}
                      className={`relative bg-white rounded-3xl p-5 md:px-6 md:py-5 border ppt-block flex items-center gap-5 card-hover ${
                        isConflict ? "border-rose-300" : "border-slate-200/90"
                      }`}
                    >
                      <div className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl ${badgeStyle} flex items-center justify-center shrink-0 z-10 shadow-sm`}>
                        {renderTimelineIcon(item.tone)}
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                          <span className="font-mono text-sm md:text-ppt-label font-bold text-slate-500">{item.step}</span>
                          <span className={`px-3 py-0.5 rounded-full text-sm md:text-ppt-label font-bold ${periodStyle}`}>
                            {item.period}
                          </span>
                        </div>
                        <h3 className="text-xl md:text-ppt-h3 font-bold text-slate-900">{item.title}</h3>
                        <p className="text-base md:text-ppt-body text-slate-700 mt-1">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );

      case 2:
        return (
          <section className={`${shellBase} bg-[#F4F7FB] text-slate-900`}>
            <header className="shrink-0 pr-36 md:pr-[220px]">
              <p className="text-sm md:text-ppt-eyebrow font-bold uppercase text-sky-700">
                Tập 2 • Sơ lược hiện tại
              </p>
              <h2 className="text-3xl md:text-ppt-h2 font-extrabold text-slate-900 mt-1.5">
                Tuổi 27: Xây lại nền móng từ gốc
              </h2>
            </header>

            <div className="mt-6 md:mt-8 flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-10 items-center">
              <div className="md:col-span-6 flex flex-col justify-center gap-4 md:gap-5 order-2 md:order-1">
                {PRESENT_PILLARS.map((item) => {
                  const iconStyle =
                    item.tone === "sky"
                      ? "bg-sky-100 text-sky-700"
                      : item.tone === "emerald"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-indigo-100 text-indigo-700";

                  return (
                    <div
                      key={item.id}
                      className="bg-white rounded-3xl p-5 md:px-6 md:py-5 border border-slate-200/90 ppt-block flex items-center gap-5 card-hover"
                    >
                      <div className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl ${iconStyle} flex items-center justify-center shrink-0`}>
                        {renderPresentIcon(item.id)}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-xl md:text-ppt-h3 font-bold text-slate-900">{item.title}</h3>
                        <p className="text-base md:text-ppt-body text-slate-700 mt-1.5">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="md:col-span-6 flex flex-col gap-4 order-1 md:order-2">
                <div className="aspect-video w-full rounded-3xl overflow-hidden ppt-block border border-slate-200/90 bg-slate-900">
                  <img src="/images/present.jpg" alt="Thói quen kỷ luật hằng ngày" className="w-full h-full object-cover" />
                </div>
                <div className="bg-white rounded-2xl px-6 py-4 border border-slate-200/90 ppt-block-sub flex flex-wrap items-center justify-between gap-3">
                  <span className="text-base md:text-ppt-sm font-bold text-slate-800">Kỷ luật tạo nền tảng vững bền</span>
                  <span className="font-mono text-sm md:text-ppt-label font-semibold text-emerald-700">
                    FPL • Tiếng Anh • 105kg → 94kg
                  </span>
                </div>
              </div>
            </div>
          </section>
        );

      case 3:
        return (
          <section className={`${shellBase} pt-16 md:pt-12 bg-slate-950 text-white bg-grid-pattern justify-center`}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center w-full my-auto">
              <div className="md:col-span-6 space-y-6">
                <span className="inline-block px-4 py-1.5 rounded-full bg-sky-600 text-white text-sm md:text-ppt-label font-bold tracking-wider uppercase">
                  Trọng tâm • Tập 3
                </span>

                <h2 className="text-4xl md:text-ppt-h1 font-extrabold tracking-tight">
                  TÔI CỦA
                  <br />
                  <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
                    TƯƠNG LAI
                  </span>
                </h2>

                <p className="text-xl md:text-ppt-h3 font-bold text-sky-300 leading-snug">
                  Từ Senior Frontend Developer đến Tech Lead / Product Owner
                </p>

                <p className="text-base md:text-ppt-body text-slate-300 max-w-xl">
                  Nâng cấp vị thế • Dẫn dắt đội ngũ • Kiến tạo giá trị bền vững trong 3–5 năm tới.
                </p>

                {!isPrint && (
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => goTo(4)}
                      className="btn-cta cursor-pointer inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-base md:text-ppt-body font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      Xem đích đến &amp; khoảng trống <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>

              <div className="md:col-span-6">
                <div className="aspect-video w-full rounded-3xl overflow-hidden ring-1 ring-sky-400/25 ppt-block-dark bg-slate-900">
                  <img src="/images/future.jpg" alt="Kiến trúc hệ thống Tech Lead" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </section>
        );

      case 4:
        return (
          <section className={`${shellBase} bg-[#F4F7FB] text-slate-900`}>
            <header className="shrink-0 pr-36 md:pr-[220px]">
              <p className="text-sm md:text-ppt-eyebrow font-bold uppercase text-sky-700">
                Tập 3 • Định hướng 3–5 năm
              </p>
              <h2 className="text-3xl md:text-ppt-h2 font-extrabold text-slate-900 mt-1.5">
                Đích đến rõ ràng &amp; Khoảng trống cần lấp
              </h2>
            </header>

            <div className="mt-6 md:mt-7 flex-1 min-h-0 flex flex-col justify-center gap-7">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7">
                {FUTURE_KPIS.map((item) => {
                  const barClass =
                    item.id === "fpl"
                      ? "bg-sky-500"
                      : item.id === "lead"
                        ? "bg-indigo-500"
                        : "bg-emerald-500";
                  return (
                    <div
                      key={item.id}
                      className="bg-white rounded-3xl p-6 md:p-7 border border-slate-200/90 ppt-block flex flex-col justify-between card-hover"
                    >
                      <div>
                        <div className={`h-1.5 w-16 rounded-full ${barClass} mb-5`} />
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-2xl ${item.bg} flex items-center justify-center shrink-0`}>
                            {renderKpiIcon(item.id)}
                          </div>
                          <div className={`text-3xl md:text-ppt-kpi font-black tabular-nums whitespace-nowrap ${item.accent}`}>
                            {item.kpi}
                          </div>
                        </div>
                      </div>
                      <div className="mt-5">
                        <h3 className="text-xl md:text-ppt-h3 font-bold text-slate-900">{item.title}</h3>
                        <p className="text-base md:text-ppt-body text-slate-600 mt-1.5">{item.sub}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="bg-sky-50/90 border border-sky-200/90 rounded-3xl p-6 md:p-7 space-y-5 ppt-panel">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm md:text-ppt-label font-extrabold tracking-wider text-sky-900 uppercase">
                    Bản đồ chuyển hóa năng lực
                  </span>
                  {!isPrint && (
                    <button
                      type="button"
                      onClick={() => goTo(5)}
                      className="cursor-pointer text-sm md:text-ppt-label font-bold text-sky-700 hover:text-sky-900 inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded"
                    >
                      Kiểm chứng bằng SMART <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-[1fr_36px_1fr_36px_1fr] items-stretch gap-3">
                  {GAP_MAP.map((step, idx) => (
                    <React.Fragment key={step.stage}>
                      <div className={`bg-white rounded-2xl p-5 md:p-6 border ${step.borderClass} flex flex-col justify-between ppt-block-sub`}>
                        <div>
                          <span className={`inline-block px-3 py-1 rounded-full text-sm md:text-ppt-label font-bold ${step.badgeClass}`}>
                            {step.stage}
                          </span>
                          <h3 className="text-lg md:text-ppt-h3 font-bold text-slate-900 mt-3 md:whitespace-nowrap">
                            {step.title}
                          </h3>
                        </div>
                        <p className="text-base md:text-ppt-sm text-slate-700 mt-2">{step.desc}</p>
                      </div>
                      {idx < GAP_MAP.length - 1 && <StageConnector tone="sky" />}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </section>
        );

      case 5:
        return (
          <section className={`${shellBase} bg-[#F4F7FB] text-slate-900`}>
            <header className="shrink-0 pr-36 md:pr-[220px]">
              <p className="text-sm md:text-ppt-eyebrow font-bold uppercase text-sky-700">
                Tập 3 • Mô hình SMART
              </p>
              <h2 className="text-3xl md:text-ppt-h2 font-extrabold text-slate-900 mt-1.5">
                Hiện thực hóa mục tiêu bằng SMART
              </h2>
            </header>

            <div className="mt-6 md:mt-8 flex-1 min-h-0 flex flex-col justify-between gap-6">
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-5 items-stretch">
                {SMART_ITEMS.map((item) => (
                  <div
                    key={item.letter}
                    className="bg-white rounded-3xl p-6 border border-slate-200/90 ppt-block text-center flex flex-col items-center card-hover"
                  >
                    <div className={`w-full h-2 rounded-full ${item.bar} mb-6`} />
                    <div
                      className={`w-[72px] h-[72px] rounded-2xl ${item.bar} text-white text-4xl font-black flex items-center justify-center shadow-md`}
                    >
                      {item.letter}
                    </div>
                    <h3 className="text-xl md:text-ppt-h3 font-bold text-slate-900 mt-5">{item.en}</h3>
                    <div className={`text-sm md:text-ppt-label font-bold ${item.text} mt-1`}>{item.vi}</div>
                    <p className="text-base md:text-ppt-sm text-slate-700 mt-4 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="bg-sky-50 border border-sky-200/90 rounded-2xl px-7 py-5 flex items-center gap-4 shrink-0 ppt-panel">
                <CheckCircle2 className="w-7 h-7 text-sky-700 shrink-0" />
                <p className="text-base md:text-ppt-body font-semibold text-slate-900">
                  S → M → A → R → T: Mục tiêu rõ ràng — đo lường bằng con số — gắn chặt mốc thời gian thực thi.
                </p>
              </div>
            </div>
          </section>
        );

      case 6:
        return (
          <section className={`${shellBase} bg-[#F4F7FB] text-slate-900`}>
            <header className="shrink-0 pr-36 md:pr-[220px]">
              <p className="text-sm md:text-ppt-eyebrow font-bold uppercase text-sky-700">
                Tập 3 • Mô hình SWOT
              </p>
              <h2 className="text-3xl md:text-ppt-h2 font-extrabold text-slate-900 mt-1.5">
                Phân tích SWOT: Hiểu mình để bứt phá đúng hướng
              </h2>
            </header>

            <div className="mt-5 md:mt-6 flex-1 min-h-0 flex flex-col justify-between gap-5">
              <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-[44px_1fr_1fr] md:grid-rows-[auto_1fr_1fr] gap-4">
                <div className="hidden md:flex items-center justify-center rounded-xl bg-slate-900 text-white font-mono text-xs font-extrabold tracking-wider">
                  SWOT
                </div>
                <div className="hidden md:flex items-center justify-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200/90 py-1.5 text-sm md:text-ppt-label font-extrabold uppercase tracking-wider text-emerald-800">
                  Thuận lợi • Tích cực
                </div>
                <div className="hidden md:flex items-center justify-center gap-2 rounded-xl bg-rose-50 border border-rose-200/90 py-1.5 text-sm md:text-ppt-label font-extrabold uppercase tracking-wider text-rose-800">
                  Hạn chế • Thách thức
                </div>

                <div className="hidden md:flex items-center justify-center rounded-2xl bg-slate-200/80 border border-slate-300/80 text-slate-700 font-extrabold text-sm tracking-widest uppercase">
                  <span className="[writing-mode:vertical-rl] rotate-180">Nội tại</span>
                </div>

                {SWOT_ITEMS.slice(0, 2).map((item) => (
                  <div
                    key={item.letter}
                    className={`bg-white rounded-3xl px-6 py-5 border ${item.border} ppt-block flex flex-col justify-between card-hover`}
                  >
                    <div>
                      <div className={`h-1.5 w-full rounded-full ${item.bar} mb-3.5`} />
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div
                            className={`w-12 h-12 rounded-2xl ${item.bar} text-white text-2xl font-black flex items-center justify-center shrink-0 shadow-sm`}
                          >
                            {item.letter}
                          </div>
                          <div className="min-w-0">
                            <h3 className="text-xl md:text-ppt-h3 font-bold text-slate-900 leading-tight">{item.en}</h3>
                            <div className={`text-sm md:text-ppt-label font-bold ${item.text}`}>{item.vi}</div>
                          </div>
                        </div>
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs md:text-sm font-bold shrink-0 ${item.badge}`}
                        >
                          {renderSwotIcon(item.letter)}
                          {item.axis}
                        </span>
                      </div>
                    </div>
                    <ul className="mt-3.5 space-y-2.5 flex-1 flex flex-col justify-center text-base md:text-ppt-sm text-slate-700">
                      {item.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <CheckCircle2 className={`w-5 h-5 ${item.bulletIcon} shrink-0 mt-1`} />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                <div className="hidden md:flex items-center justify-center rounded-2xl bg-slate-200/80 border border-slate-300/80 text-slate-700 font-extrabold text-sm tracking-widest uppercase">
                  <span className="[writing-mode:vertical-rl] rotate-180">Bên ngoài</span>
                </div>

                {SWOT_ITEMS.slice(2, 4).map((item) => (
                  <div
                    key={item.letter}
                    className={`bg-white rounded-3xl px-6 py-5 border ${item.border} ppt-block flex flex-col justify-between card-hover`}
                  >
                    <div>
                      <div className={`h-1.5 w-full rounded-full ${item.bar} mb-3.5`} />
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div
                            className={`w-12 h-12 rounded-2xl ${item.bar} text-white text-2xl font-black flex items-center justify-center shrink-0 shadow-sm`}
                          >
                            {item.letter}
                          </div>
                          <div className="min-w-0">
                            <h3 className="text-xl md:text-ppt-h3 font-bold text-slate-900 leading-tight">{item.en}</h3>
                            <div className={`text-sm md:text-ppt-label font-bold ${item.text}`}>{item.vi}</div>
                          </div>
                        </div>
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs md:text-sm font-bold shrink-0 ${item.badge}`}
                        >
                          {renderSwotIcon(item.letter)}
                          {item.axis}
                        </span>
                      </div>
                    </div>
                    <ul className="mt-3.5 space-y-2.5 flex-1 flex flex-col justify-center text-base md:text-ppt-sm text-slate-700">
                      {item.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <CheckCircle2 className={`w-5 h-5 ${item.bulletIcon} shrink-0 mt-1`} />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="bg-sky-50 border border-sky-200/90 rounded-2xl px-7 py-4 flex items-center gap-4 shrink-0 ppt-panel">
                <Compass className="w-7 h-7 text-sky-700 shrink-0" />
                <p className="text-base md:text-ppt-body font-semibold text-slate-900">
                  Chiến lược S–O &amp; W–O: Lấy 5+ năm thực chiến + kỷ luật ISTJ làm đòn bẩy, dùng 6 kỳ FPL lấp khoảng trống bằng cấp &amp; System Design để bứt phá lên Tech Lead / PO.
                </p>
              </div>
            </div>
          </section>
        );

      case 7:
        return (
          <section className={`${shellBase} bg-[#F4F7FB] text-slate-900`}>
            <header className="shrink-0 pr-36 md:pr-[220px]">
              <p className="text-sm md:text-ppt-eyebrow font-bold uppercase text-sky-700">
                Tập 3 • Action Plan tại FPL
              </p>
              <h2 className="text-3xl md:text-ppt-h2 font-extrabold text-slate-900 mt-1.5">
                Lộ trình 6 kỳ: Học thuật song hành Sản phẩm
              </h2>
            </header>

            <div className="mt-6 md:mt-8 flex-1 min-h-0 flex flex-col justify-between gap-6">
              <div className="flex-1 grid grid-cols-1 md:grid-cols-[1fr_36px_1fr_36px_1fr] items-stretch gap-3">
                {ROADMAP_PHASES.map((phase, idx) => (
                  <React.Fragment key={phase.id}>
                    <div className="bg-white rounded-3xl p-6 md:p-7 border border-slate-200/90 ppt-block flex flex-col card-hover">
                      <div className={`h-2 rounded-full ${phase.bar} mb-5`} />
                      <div className="flex items-center justify-between gap-2">
                        <span className={`px-3.5 py-1 rounded-full text-sm md:text-ppt-label font-bold ${phase.badge}`}>
                          {phase.tag}
                        </span>
                        <span className="font-mono text-sm md:text-ppt-label font-bold text-slate-700">{phase.sem}</span>
                      </div>
                      <div className={`w-14 h-14 rounded-2xl ${phase.badge} flex items-center justify-center my-5`}>
                        {renderPhaseIcon(phase.id)}
                      </div>
                      <h3 className="text-xl md:text-ppt-h3 font-bold text-slate-900">{phase.title}</h3>
                      <ul className="mt-4 space-y-4 text-base md:text-ppt-body text-slate-700">
                        {phase.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-3">
                            <CheckCircle2 className="w-6 h-6 text-sky-600 shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    {idx < ROADMAP_PHASES.length - 1 && <StageConnector tone="slate" />}
                  </React.Fragment>
                ))}
              </div>

              <div className="bg-slate-900 text-white rounded-2xl px-7 py-5 flex items-center gap-4 shrink-0 ppt-block-dark">
                <Zap className="w-7 h-7 text-sky-400 shrink-0" />
                <p className="text-base md:text-ppt-body font-semibold">
                  Biến mỗi kỳ học tại FPL thành một bản nâng cấp thực thụ của năng lực lẫn thương hiệu giathuc.dev.
                </p>
              </div>
            </div>
          </section>
        );

      case 8:
        return (
          <section className={`${shellBase} bg-[#F4F7FB] text-slate-900`}>
            <header className="shrink-0 pr-36 md:pr-[220px]">
              <p className="text-sm md:text-ppt-eyebrow font-bold uppercase text-sky-700">
                Tập 3 • Live Sprint
              </p>
              <h2 className="text-3xl md:text-ppt-h2 font-extrabold text-slate-900 mt-1.5">
                3 hành động đang thực thi ngay lúc này
              </h2>
            </header>

            <div className="mt-6 md:mt-8 flex-1 min-h-0 flex flex-col justify-between gap-5 md:gap-6">
              {LIVE_SPRINTS.map((sprint) => (
                <div
                  key={sprint.num}
                  className="flex-1 bg-white rounded-3xl p-5 md:px-8 md:py-6 border border-slate-200/90 ppt-block flex flex-wrap md:flex-nowrap items-center justify-between gap-5 card-hover"
                >
                  <div className="flex items-center gap-5 min-w-0">
                    <div
                      className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl ${sprint.bg} text-white font-mono font-extrabold text-xl md:text-2xl flex items-center justify-center shrink-0`}
                    >
                      {sprint.num}
                    </div>
                    <div className={`w-14 h-14 rounded-2xl ${sprint.iconBg} hidden sm:flex items-center justify-center shrink-0`}>
                      {renderSprintIcon(sprint.id)}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xl md:text-ppt-h3 font-bold text-slate-900">{sprint.title}</h3>
                      <p className="text-base md:text-ppt-body text-slate-700 mt-1">{sprint.desc}</p>
                    </div>
                  </div>
                  <span
                    className={`md:w-[310px] text-center px-5 py-3 rounded-full text-sm md:text-ppt-label font-bold shrink-0 ${sprint.badge}`}
                  >
                    {sprint.cadence}
                  </span>
                </div>
              ))}
            </div>
          </section>
        );

      case 9:
        return (
          <section className={`${shellBase} bg-[#F4F7FB] text-slate-900`}>
            <header className="shrink-0 pr-36 md:pr-[220px]">
              <p className="text-sm md:text-ppt-eyebrow font-bold uppercase text-sky-700">
                Tập 3 • Giá trị cốt lõi
              </p>
              <h2 className="text-3xl md:text-ppt-h2 font-extrabold text-slate-900 mt-1.5">
                Gia đình là gốc rễ, cộng đồng là lan tỏa
              </h2>
            </header>

            <div className="mt-6 md:mt-8 flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-10 items-center">
              <div className="md:col-span-6 flex flex-col gap-4">
                <div className="aspect-video w-full rounded-3xl overflow-hidden ppt-block border border-slate-200/90 bg-slate-900">
                  <img src="/images/family.jpg" alt="Gia đình tại Củ Chi" className="w-full h-full object-cover" />
                </div>
                <div className="bg-white rounded-2xl px-6 py-4 border border-slate-200/90 ppt-block-sub flex flex-wrap items-center justify-between gap-3">
                  <span className="text-base md:text-ppt-sm font-bold text-slate-800">Củ Chi — Điểm tựa tinh thần mỗi ngày</span>
                  <span className="font-mono text-sm md:text-ppt-label font-semibold text-rose-600">
                    Gia đình • Cộng đồng
                  </span>
                </div>
              </div>

              <div className="md:col-span-6 flex flex-col justify-center gap-6">
                <div className="bg-white rounded-3xl p-6 md:p-7 border border-slate-200/90 ppt-block flex flex-col justify-center card-hover">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                      <Heart className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl md:text-ppt-h3 font-bold text-slate-900">
                      Gốc rễ — Báo hiếu gia đình tại Củ Chi
                    </h3>
                  </div>
                  <p className="text-base md:text-ppt-body text-slate-700 mt-4 leading-relaxed">
                    Sống gần quê nhà, trực tiếp đồng hành và chăm sóc mẹ trong cuộc sống hằng ngày.
                  </p>
                </div>

                <div className="bg-white rounded-3xl p-6 md:p-7 border border-slate-200/90 ppt-block flex flex-col justify-center card-hover">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
                      <Users className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl md:text-ppt-h3 font-bold text-slate-900">
                      Lan tỏa — Chia sẻ tri thức Code &amp; AI
                    </h3>
                  </div>
                  <p className="text-base md:text-ppt-body text-slate-700 mt-4 leading-relaxed">
                    Đồng hành cùng cộng đồng nhỏ, hướng dẫn kiến thức lập trình và ứng dụng AI thực tế.
                  </p>
                </div>
              </div>
            </div>
          </section>
        );

      case 10:
      default:
        return (
          <section
            className={
              isPrint
                ? "w-[1600px] h-[900px] px-24 py-12 bg-slate-950 text-white bg-grid-pattern flex flex-col items-center justify-center text-center gap-8 overflow-hidden"
                : "w-full px-6 py-12 md:w-[1600px] md:h-[900px] md:px-24 md:py-12 bg-slate-950 text-white bg-grid-pattern flex flex-col items-center justify-center text-center gap-7 md:gap-8"
            }
          >
            <span className="inline-block px-6 py-2.5 rounded-full bg-slate-900 border border-sky-400/40 text-sky-300 text-sm md:text-ppt-label font-bold tracking-wider uppercase">
              End Credits • Cảm ơn thầy và các bạn đã lắng nghe
            </span>

            <blockquote className="text-2xl md:text-[48px] md:leading-[1.3] font-extrabold text-white max-w-[1160px] text-balance">
              &ldquo;Kinh nghiệm giúp đi nhanh, nền tảng vững giúp đi xa — và gia đình là lý do để không ngừng tiến bước.&rdquo;
            </blockquote>

            <div className="w-44 h-1.5 bg-sky-500 mx-auto rounded-full" />

            <div className="flex flex-wrap justify-center gap-4 pt-1">
              <span className="px-6 py-3 rounded-full bg-slate-900 border border-slate-700 text-base md:text-ppt-body font-semibold text-slate-100 ppt-block-dark">
                Nguyễn Hoàng Gia Thức
              </span>
              <span className="px-6 py-3 rounded-full bg-slate-900 border border-slate-700 font-mono text-base md:text-ppt-body font-bold text-sky-400 ppt-block-dark">
                PS52314 • PDP102.03
              </span>
              <a
                href="https://www.linkedin.com/in/giathuc/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cta cursor-pointer inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-sky-600 hover:bg-sky-500 text-white text-base md:text-ppt-body font-bold ppt-block-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Linkedin className="w-5 h-5" /> linkedin.com/in/giathuc
              </a>
              <a
                href="https://esgantall.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cta cursor-pointer inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-sky-600 hover:bg-sky-500 text-white text-base md:text-ppt-body font-bold ppt-block-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <img
                  src="/images/esgantall-logo.png"
                  alt="ESGAntall"
                  className="w-6 h-6 rounded-md object-contain shrink-0"
                />
                esgantall.vercel.app
              </a>
            </div>

            {!isPrint && (
              <p className="text-sm md:text-ppt-label text-slate-400 pt-2">
                Phím tắt: <span className="font-mono text-slate-300">R</span> về đầu •{" "}
                <span className="font-mono text-slate-300">G</span> tổng quan {SLIDES.length} slide •{" "}
                <span className="font-mono text-slate-300">B</span> màn hình đen Q&amp;A
              </p>
            )}
          </section>
        );
      }
    })();

    return (
      <div className="relative w-full h-full">
        {/* Slide Master Logo — Top Right on all slides */}
        <div className="pointer-events-none select-none z-20 absolute top-4 right-5 md:top-7 md:right-16">
          <img
            src="/images/fpt-polytechnic-logo.png"
            alt="FPT Polytechnic"
            className="h-12 md:h-16 w-auto object-contain"
          />
        </div>

        {slideBody}
      </div>
    );
  };

  const stageThemeBg = activeSlide.theme === "dark" ? "bg-slate-950" : "bg-[#F4F7FB]";

  return (
    <>
      <div className={`h-dvh flex flex-col overflow-hidden print:hidden ${stageThemeBg}`}>
      {/* Always-visible 3px Progress Bar */}
      <div className="fixed top-0 inset-x-0 z-50 h-[3px] bg-slate-800/80 print:hidden">
        <div
          className="h-full bg-gradient-to-r from-sky-400 to-indigo-500 transition-all duration-300"
          style={{ width: `${((current + 1) / SLIDES.length) * 100}%` }}
        />
      </div>

      {/* Full-Width Balanced 44px Browser Chrome (Auto-hides in Fullscreen or via 'H') */}
      {!chromeHidden && (
        <header className="shrink-0 z-40 h-11 border-b border-slate-800 bg-slate-900/95 backdrop-blur px-4 sm:px-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3 print:hidden">
          <div className="justify-self-start flex items-center gap-3 min-w-0 max-w-full">
            <div className="hidden md:flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
            </div>
            <button
              type="button"
              onClick={() => goTo(0)}
              aria-label="Về trang bìa giathuc.dev"
              className="cursor-pointer flex items-center gap-1.5 bg-slate-800/90 hover:bg-slate-800 border border-slate-700/80 rounded-full px-3 py-1 text-sm font-mono text-sky-300 truncate max-w-[180px] sm:max-w-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <Lock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="truncate">{activeSlide.url}</span>
            </button>
          </div>

          <nav
            aria-label="Các tập nội dung"
            className="justify-self-center hidden lg:flex items-center gap-1 bg-slate-800/70 p-0.5 rounded-full border border-slate-700/60"
          >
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
                  className={`cursor-pointer px-3.5 py-1 rounded-full text-sm font-semibold transition whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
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

          <div className="justify-self-end flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => goTo(current - 1)}
              disabled={current === 0}
              aria-label="Slide trước"
              title="Slide trước (← / PgUp)"
              className="cursor-pointer p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition disabled:opacity-35 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setShowOverview(true)}
              aria-label={`Mở tổng quan ${SLIDES.length} slide`}
              title={`Tổng quan ${SLIDES.length} slide (G)`}
              className="cursor-pointer px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-mono font-semibold text-slate-100 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              {activeSlide.number} / {SLIDES.length}
            </button>
            <button
              type="button"
              onClick={() => goTo(current + 1)}
              disabled={current === SLIDES.length - 1}
              aria-label="Slide tiếp theo"
              title="Slide tiếp theo (→ / PgDn / Space)"
              className="cursor-pointer p-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white transition disabled:opacity-35 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setShowNotes((prev) => !prev)}
              aria-label="Bật hoặc tắt ghi chú thuyết trình"
              title="Ghi chú thuyết trình (N)"
              className={`cursor-pointer p-1.5 rounded-lg transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                showNotes
                  ? "bg-sky-600 text-white"
                  : "bg-slate-800 hover:bg-slate-700 text-slate-200"
              }`}
            >
              <FileText className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handlePrint}
              aria-label={`In hoặc xuất PDF ${SLIDES.length} slide`}
              title={`Xuất PDF ${SLIDES.length} slide 16:9 (Ctrl+P — chọn Lưu dưới dạng PDF)`}
              className="cursor-pointer inline-flex p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setChromeHidden(true)}
              aria-label="Ẩn thanh điều hướng"
              title="Ẩn thanh điều hướng (H)"
              className="cursor-pointer hidden sm:inline-flex p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <EyeOff className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? "Thoát toàn màn hình" : "Trình chiếu toàn màn hình"}
              title="Toàn màn hình (F)"
              className="cursor-pointer p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </header>
      )}

      {/* Main 16:9 Scaled Stage */}
      <main
        ref={stageRef}
        className={`relative flex-1 min-h-0 flex items-center justify-center print:hidden ${
          isDesktopStage ? "overflow-hidden" : "overflow-y-auto items-start"
        } ${stageThemeBg}`}
      >
        {stageMetrics === null ? (
          <div className="opacity-0 pointer-events-none" aria-hidden="true" />
        ) : stageMetrics.isDesktop ? (
          <div
            style={{
              width: ARTBOARD_W * stageMetrics.scale,
              height: ARTBOARD_H * stageMetrics.scale,
            }}
            className="relative shrink-0"
          >
            <div
              style={{
                width: ARTBOARD_W,
                height: ARTBOARD_H,
                transform: `scale(${stageMetrics.scale})`,
                transformOrigin: "top left",
              }}
            >
              <div key={current} className="slide-enter w-full h-full">
                {renderSlide(current, false)}
              </div>
            </div>
          </div>
        ) : (
          <div key={current} className="w-full slide-enter">
            {renderSlide(current, false)}
          </div>
        )}
      </main>

      {/* Subtle Floating Corner Pill when Chrome is Hidden / Fullscreen */}
      {chromeHidden && (
        <div className="fixed bottom-4 right-4 z-40 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-slate-200 shadow-lg backdrop-blur opacity-25 hover:opacity-100 focus-within:opacity-100 transition print:hidden">
          <button
            type="button"
            onClick={() => goTo(current - 1)}
            disabled={current === 0}
            aria-label="Slide trước"
            className="cursor-pointer p-1 rounded-full hover:bg-slate-800 disabled:opacity-35"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setShowOverview(true)}
            aria-label="Mở tổng quan slide"
            className="cursor-pointer px-2 font-mono text-sm font-bold"
          >
            {activeSlide.number}/{SLIDES.length}
          </button>
          <button
            type="button"
            onClick={() => goTo(current + 1)}
            disabled={current === SLIDES.length - 1}
            aria-label="Slide tiếp theo"
            className="cursor-pointer p-1 rounded-full hover:bg-slate-800 disabled:opacity-35"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setChromeHidden(false)}
            aria-label="Hiện thanh điều hướng"
            title="Hiện thanh điều hướng (H)"
            className="cursor-pointer p-1 rounded-full hover:bg-slate-800 text-sky-400"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Presenter Speaker Notes Drawer (N) */}
      {showNotes && (
        <aside
          aria-label="Ghi chú thuyết trình"
          className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-xl z-40 bg-slate-900/95 border border-slate-700 text-slate-100 rounded-2xl p-4 shadow-2xl backdrop-blur print:hidden"
        >
          <div className="flex items-center justify-between gap-3 mb-2">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-sky-400" />
              <span className="text-sm font-bold text-sky-300 uppercase tracking-wider">
                Speaker Notes • {activeSlide.title}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowNotes(false)}
              aria-label="Đóng ghi chú"
              className="cursor-pointer p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-base text-slate-200 leading-relaxed">{activeSlide.notes}</p>
        </aside>
      )}

      {/* Overview Modal (G) */}
      {showOverview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Tổng quan ${SLIDES.length} Slide`}
          onClick={() => setShowOverview(false)}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 print:hidden"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-900 border border-slate-700 text-white rounded-3xl max-w-4xl w-full p-6 space-y-5 shadow-2xl max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <LayoutGrid className="w-5 h-5 text-sky-400" />
                <h3 className="text-xl font-bold text-white">Tổng quan {SLIDES.length} Slide</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowOverview(false)}
                aria-label="Đóng tổng quan"
                className="cursor-pointer p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {SLIDES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    goTo(s.id);
                    setShowOverview(false);
                  }}
                  className={`cursor-pointer p-3.5 rounded-2xl border text-left transition flex flex-col justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    s.id === current
                      ? "bg-sky-600 border-sky-400 text-white"
                      : "bg-slate-800/90 border-slate-700 text-slate-100 hover:border-sky-400"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-bold opacity-85">{s.number}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-sm font-semibold ${
                        s.theme === "dark"
                          ? "bg-slate-950/60 text-sky-300"
                          : "bg-white/90 text-slate-800"
                      }`}
                    >
                      {s.theme === "dark" ? "Dark" : "Light"}
                    </span>
                  </div>
                  <div className="text-sm font-bold leading-snug">{s.shortTitle}</div>
                </button>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-800 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-400">
              <span><strong className="text-slate-200 font-mono">← / → / PgDn</strong> Chuyển slide</span>
              <span><strong className="text-slate-200 font-mono">1–9, 0</strong> Nhảy slide</span>
              <span><strong className="text-slate-200 font-mono">F</strong> Fullscreen</span>
              <span><strong className="text-slate-200 font-mono">N</strong> Ghi chú</span>
              <span><strong className="text-slate-200 font-mono">B</strong> Màn hình đen</span>
              <span><strong className="text-slate-200 font-mono">H</strong> Ẩn/hiện thanh trên</span>
              <span><strong className="text-slate-200 font-mono">Ctrl+P</strong> Xuất PDF 16:9</span>
            </div>
          </div>
        </div>
      )}

      {/* Blackout Screen Overlay (B) */}
      {blackout && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Màn hình tạm dừng"
          onClick={() => setBlackout(false)}
          className="fixed inset-0 z-[60] bg-black flex items-end justify-center p-6 cursor-pointer print:hidden"
        >
          <p className="text-sm text-slate-600 select-none">
            Nhấn <span className="font-mono">B</span>, <span className="font-mono">Esc</span> hoặc click để tiếp tục trình chiếu
          </p>
        </div>
      )}

      </div>

      {/* Full Print Deck for PDF Export (Ctrl+P) */}
      <div ref={printDeckRef} className="hidden print:block print-deck">
        {SLIDES.map((slide) => (
          <div key={slide.id} className="print-slide">
            {renderSlide(slide.id, true)}
          </div>
        ))}
      </div>
    </>
  );
}
