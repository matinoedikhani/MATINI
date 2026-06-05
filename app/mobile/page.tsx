"use client";
import { useState, useRef } from "react";
import {
  Home, BookOpen, User, Play, Users, Trophy, Settings,
  Rocket, Code, Brain, GraduationCap, Briefcase, MessageCircle,
  ChevronLeft, Star, Clock, Users as UsersIcon, Sparkles, X,
  Radio, Archive, Wallet, Bot, Swords, Building2,
  FolderKanban, ExternalLink, CheckCircle, ArrowUpRight,
  Send, BarChart2, Package, Cpu, Globe, Video
} from "lucide-react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const topUsers = [
  { rank: 1, name: "علی رضایی",   score: 9800, bonus: 100000, avatar: "🎓" },
  { rank: 2, name: "مریم احمدی",  score: 9500, bonus: 75000,  avatar: "👩‍💻" },
  { rank: 3, name: "رضا محمدی",   score: 9200, bonus: 50000,  avatar: "👨‍🔬" },
  { rank: 4, name: "سارا کریمی",  score: 8900, bonus: 0,      avatar: "👩‍🎨" },
  { rank: 5, name: "حسن نوری",    score: 8750, bonus: 0,      avatar: "👨‍💼" },
];

const mentors = [
  { id: 1, name: "امیر سعیدی", spec: "برنامه‌نویسی وب", exp: "۸ سال", rate: 4.9, students: 1240, avatar: "👨‍🏫", available: true },
  { id: 2, name: "میلاد فتحی",  spec: "برنامه‌نویسی وب", exp: "۷ سال", rate: 4.8, students: 980,  avatar: "👨‍💻", available: true },
  { id: 3, name: "نگار حسینی",  spec: "هوش مصنوعی",     exp: "۶ سال", rate: 4.9, students: 1500, avatar: "👩‍🔬", available: false },
  { id: 4, name: "کیان راد",     spec: "طراحی UI/UX",   exp: "۵ سال", rate: 4.7, students: 870,  avatar: "🎨",   available: true },
];

const features = [
  { id: "live",         name: "لایو",         icon: Radio,        desc: "کلاس‌های زنده",    color: "from-rose-500 to-red-600",     glow: "shadow-rose-500/30" },
  { id: "mentor",       name: "منتور من",     icon: Users,        desc: "مشاوره تخصصی",     color: "from-blue-500 to-cyan-600",    glow: "shadow-blue-500/30" },
  { id: "financial",    name: "کیف پول",      icon: Wallet,       desc: "مدیریت مالی",       color: "from-emerald-500 to-teal-600", glow: "shadow-emerald-500/30" },
  { id: "shuttle",      name: "بوت کمپ",      icon: Rocket,       desc: "آموزش فشرده",       color: "from-orange-500 to-amber-600", glow: "shadow-orange-500/30" },
  { id: "prerequisites",name: "ابزارها",      icon: Settings,     desc: "نصب و راه‌اندازی",  color: "from-slate-500 to-slate-600",  glow: "shadow-slate-500/30" },
  { id: "chatbot",      name: "دستیار AI",    icon: Bot,          desc: "هوشمند ۲۴/۷",       color: "from-cyan-500 to-sky-600",    glow: "shadow-cyan-500/30" },
  { id: "final-exam",   name: "آزمون",         icon: GraduationCap,desc: "دریافت گواهی",     color: "from-amber-500 to-yellow-600", glow: "shadow-amber-500/30" },
  { id: "challenges",   name: "چالش",          icon: Swords,       desc: "مسابقات هفتگی",    color: "from-pink-500 to-rose-600",   glow: "shadow-pink-500/30" },
  { id: "startup",      name: "استارتاپ",     icon: Building2,    desc: "فرصت‌های شغلی",    color: "from-green-500 to-emerald-600",glow: "shadow-green-500/30" },
  { id: "projects",     name: "پروژه",         icon: FolderKanban, desc: "پروژه‌های عملی",    color: "from-blue-500 to-sky-600",    glow: "shadow-blue-500/30" },
  { id: "competition",  name: "رقابت",         icon: Trophy,       desc: "جدول امتیازات",    color: "from-amber-400 to-orange-600", glow: "shadow-amber-500/30" },
];

// ─── STYLED HELPERS ──────────────────────────────────────────────────────────

const Glass = ({
  children, className = "", glow = "", accent = "",
  onClick, as: Tag = "div",
}: {
  children: React.ReactNode; className?: string; glow?: string;
  accent?: string; onClick?: () => void; as?: any;
}) => {
  const Element = onClick ? "button" : Tag;
  return (
    <Element
      onClick={onClick}
      type={onClick ? "button" : undefined}
      style={{
        WebkitTapHighlightColor: 'transparent',
        touchAction: 'manipulation',
      }}
      className={[
        "relative overflow-hidden rounded-2xl border border-white/10",
        "bg-white/[0.04] backdrop-blur-xl",
        "shadow-xl transition-all duration-300",
        glow && onClick ? `active:shadow-2xl active:${glow}` : "",
        accent,
        onClick ? "cursor-pointer active:scale-95 text-left w-full" : "",
        className,
      ].filter(Boolean).join(" ")}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent pointer-events-none" />
      {children}
    </Element>
  );
};

const Pill = ({ children, color = "bg-white/10 text-slate-400" }: { children: React.ReactNode; color?: string }) => (
  <span className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full border border-white/10 ${color}`}>
    {children}
  </span>
);

// ─── BACK HEADER ─────────────────────────────────────────────────────────────

function BackHeader({ title, onBack }: { title: string; onBack: () => void }) {
  return (
    <header className="sticky top-0 z-20 backdrop-blur-xl bg-slate-950/70 border-b border-white/10 px-4 py-3 flex items-center gap-3">
      <button
        onClick={onBack}
        type="button"
        className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 active:bg-white/20 transition-all text-white/70 active:text-white"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <h1 className="text-white font-bold text-base">{title}</h1>
    </header>
  );
}

// ─── VIDEO MODAL ─────────────────────────────────────────────────────────────

function VideoModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 backdrop-blur-2xl" dir="rtl">
      <div className="flex items-center justify-between px-4 pt-10 pb-4">
        <div>
          <h2 className="text-white font-black text-lg">ویدیو معرفی app</h2>
          <p className="text-slate-400 text-xs mt-0.5">آکادمی ICYRAN</p>
        </div>
        <button
          onClick={onClose}
          onTouchEnd={onClose}
          type="button"
          className="w-9 h-9 rounded-full bg-white/10 active:bg-white/20 flex items-center justify-center transition-all"
        >
          <X className="w-5 h-5 text-white/70" />
        </button>
      </div>

      <div className="px-4">
        <Glass className="overflow-hidden">
          <div className="relative aspect-video bg-slate-900">
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0"
              title="ویدیو معرفی ICYRAN"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </Glass>
      </div>

      <div className="px-4 mt-4">
        <Glass className="p-4">
          <p className="text-white font-bold text-sm mb-3">معرفی آکادمی هوش مصنوعی ICYRAN</p>
          <p className="text-slate-400 text-xs leading-relaxed mb-4">
            با خدمات، دوره‌ها و امکانات منحصر‌به‌فرد آکادمی ICYRAN آشنا شوید.
          </p>
          <div className="grid grid-cols-3 gap-3">
            {[["۱۰۰+", "دوره"], ["۵k+", "دانشجو"], ["۹۸٪", "رضایت"]].map(([val, label]) => (
              <div key={label} className="text-center p-2 rounded-xl bg-white/5">
                <p className="text-white font-black text-xl">{val}</p>
                <p className="text-slate-500 text-[10px] mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </Glass>
      </div>

      <div className="px-4 mt-3">
        <button
          onClick={onClose}
          onTouchEnd={onClose}
          type="button"
          className="w-full h-12 rounded-2xl bg-white/10 active:bg-white/20 border border-white/20 text-white font-bold text-sm transition-all flex items-center justify-center gap-2"
        >
          <Play className="w-4 h-4" /> شروع یادگیری
        </button>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

export default function MobileApp() {
  const [tab, setTab] = useState<"home" | "courses" | "profile">("home");
  const [featureId, setFeatureId] = useState<string | null>(null);
  const [showVideo, setShowVideo] = useState(false);

  return (
    <>
      <style>{`
        @keyframes pulse-glow {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.15); }
        }
        @keyframes live-pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(239,68,68,0.5); }
          50% { box-shadow: 0 0 0 8px rgba(239,68,68,0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .live-dot { animation: live-pulse 2s ease-in-out infinite; }
        .float-anim { animation: float 3s ease-in-out infinite; }
        .shimmer-text {
          background: linear-gradient(90deg, #67e8f9, #38bdf8, #818cf8, #38bdf8, #67e8f9);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 3s linear infinite;
        }
        * { -webkit-tap-highlight-color: transparent !important; }
        button, [role="button"] { 
          -webkit-tap-highlight-color: transparent !important;
          touch-action: manipulation !important;
          -webkit-user-select: none !important;
          user-select: none !important;
        }
        input, textarea, select { -webkit-appearance: none; appearance: none; }
      `}</style>

      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-950 to-black pb-24" dir="rtl">

        {/* ─── HEADER ─── */}
        <header className="sticky top-0 z-30 backdrop-blur-2xl bg-slate-950/60 border-b border-white/[0.07]">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/30 float-anim">
                <Cpu className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="shimmer-text font-black text-xl tracking-widest leading-none">ICYRAN</h1>
                <p className="text-slate-500 text-[10px] leading-none mt-0.5">آکادمی هوش مصنوعی</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/20">
                <span className="w-2 h-2 rounded-full bg-rose-500 live-dot inline-block" />
                <span className="text-rose-400 text-[10px] font-bold">live</span>
              </div>
              <button type="button" className="w-9 h-9 rounded-full bg-white/10 active:bg-white/20 flex items-center justify-center transition-all border border-white/10">
                <User className="w-4 h-4 text-white/60" />
              </button>
            </div>
          </div>
        </header>

        {/* ─── CONTENT ─── */}
        <main className="px-4 pt-4 space-y-6">
          {featureId
            ? <FeaturePage id={featureId} onBack={() => setFeatureId(null)} />
            : tab === "home"    ? <HomeTab onFeature={setFeatureId} onVideo={() => setShowVideo(true)} />
            : tab === "courses" ? <CoursesTab />
            :                     <ProfileTab />
          }
        </main>

        {/* ─── BOTTOM NAV ─── */}
        {!featureId && (
          <nav className="fixed bottom-0 inset-x-0 z-30 backdrop-blur-2xl bg-slate-950/70 border-t border-white/[0.07] flex p-2 gap-1">
            {([
              { id: "home",    label: "خانه",    Icon: Home },
              { id: "courses", label: "دوره‌ها",  Icon: BookOpen },
              { id: "profile", label: "پروفایل", Icon: User },
            ] as const).map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                type="button"
                className={[
                  "flex-1 flex flex-col items-center gap-1 py-2 rounded-2xl transition-all duration-200 text-xs font-medium",
                  tab === id
                    ? "bg-white/15 text-white shadow-lg"
                    : "text-slate-500 active:text-slate-300 active:bg-white/5",
                ].join(" ")}
              >
                <Icon className="w-5 h-5" />
                {label}
              </button>
            ))}
          </nav>
        )}
      </div>

      {showVideo && <VideoModal onClose={() => setShowVideo(false)} />}
    </>
  );
}

// ─── HOME TAB ────────────────────────────────────────────────────────────────

function HomeTab({ onFeature, onVideo }: { onFeature: (id: string) => void; onVideo: () => void }) {
  return (
    <div className="space-y-6">

      {/* Hero Video Card */}
      <button
        onClick={onVideo}
        onTouchEnd={onVideo}
        type="button"
        className="w-full relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl shadow-xl transition-all duration-300 active:shadow-2xl active:shadow-cyan-500/20 p-5 border-t-2 border-t-cyan-400/60 group active:scale-95 cursor-pointer"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent pointer-events-none" />
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-blue-600/20 flex items-center justify-center border border-cyan-400/30 group-active:border-cyan-400/60 transition-all">
              <Video className="w-7 h-7 text-cyan-400" />
            </div>
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 rounded-full border-2 border-slate-950 flex items-center justify-center">
              <span className="w-1.5 h-1.5 bg-white rounded-full" />
            </span>
          </div>
          <div className="flex-1">
            <p className="text-white font-bold text-base">ویدیو معرفی آکادمی</p>
            <p className="text-slate-400 text-xs mt-0.5">با ICYRAN آشنا شوید</p>
            <div className="flex items-center gap-3 mt-2">
              <Pill color="bg-cyan-500/10 text-cyan-400">۵ دقیقه</Pill>
              <Pill color="bg-emerald-500/10 text-emerald-400">رایگان</Pill>
            </div>
          </div>
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-active:bg-cyan-500/20 group-active:scale-110 transition-all border border-white/10">
            <Play className="w-4 h-4 text-white mr-0.5" />
          </div>
        </div>
      </button>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => onFeature("live")}
          onTouchEnd={() => onFeature("live")}
          type="button"
          className="relative overflow-hidden rounded-2xl p-4 bg-gradient-to-br from-rose-500/20 to-red-700/10 border border-rose-500/20 active:border-rose-500/40 transition-all active:scale-95 text-right group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-rose-500/10 to-transparent opacity-0 group-active:opacity-100 transition-opacity" />
          <div className="flex items-center gap-1 mb-2">
            <span className="w-2 h-2 rounded-full bg-rose-500 live-dot" />
            <span className="text-rose-400 text-[10px] font-bold">زنده الان</span>
          </div>
          <p className="text-white font-bold text-sm">ورود به لایو</p>
          <p className="text-slate-400 text-xs mt-0.5">۱۲۳ نفر آنلاین</p>
        </button>

        <button 
          onTouchEnd={() => {}}
          type="button" 
          className="relative overflow-hidden rounded-2xl p-4 bg-gradient-to-br from-blue-500/20 to-cyan-700/10 border border-blue-500/20 active:border-blue-500/40 transition-all active:scale-95 text-right group">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-active:opacity-100 transition-opacity" />
          <MessageCircle className="w-5 h-5 text-blue-400 mb-2" />
          <p className="text-white font-bold text-sm">مشاوره رایگان</p>
          <p className="text-slate-400 text-xs mt-0.5">پاسخ در ۵ دقیقه</p>
        </button>
      </div>

      {/* Feature Grid */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <h3 className="text-white font-bold text-sm">امکانات ویژه</h3>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {features.map((f) => (
            <FeatureCard key={f.id} feature={f} onClick={() => onFeature(f.id)} />
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent rounded-full my-2" />

      {/* Bootcamp CTA */}
      <button
        onClick={() => onFeature("shuttle")}
        onTouchEnd={() => onFeature("shuttle")}
        type="button"
        className="w-full relative overflow-hidden rounded-2xl border border-emerald-500/30 bg-white/[0.04] backdrop-blur-xl shadow-xl transition-all duration-300 active:shadow-2xl active:shadow-emerald-500/30 active:border-emerald-400/60 p-6 text-right group bg-gradient-to-br from-emerald-600/20 to-teal-800/10 active:scale-95 cursor-pointer"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent pointer-events-none" />
        <div className="flex items-start justify-between mb-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/40 group-active:scale-110 transition-transform">
            <Rocket className="w-6 h-6 text-white" />
          </div>
          <ArrowUpRight className="w-5 h-5 text-emerald-400 group-active:translate-x-0.5 group-active:-translate-y-0.5 transition-transform" />
        </div>
        <h3 className="text-white font-black text-xl mb-1">شروع برنامه‌نویسی</h3>
        <p className="text-emerald-300/80 text-sm mb-3">بوت‌کمپ آیسیران - آموزش فشرده و عملی</p>
        <div className="flex flex-wrap gap-2">
          <Pill color="bg-emerald-500/20 text-emerald-300">۳ تا ۴ ماه</Pill>
          <Pill color="bg-white/10 text-slate-300">ضمانت استخدام</Pill>
          <Pill color="bg-teal-500/20 text-teal-300">شروع فوری</Pill>
        </div>
      </button>
    </div>
  );
}

function FeatureCard({ feature, onClick }: { feature: typeof features[0]; onClick: () => void }) {
  const Icon = feature.icon;
  return (
    <button
      onClick={onClick}
      onTouchEnd={onClick}
      type="button"
      className={[
        "group relative overflow-hidden rounded-2xl p-4 text-right w-full",
        "bg-white/[0.04] active:bg-white/[0.07] border border-white/10 active:border-white/20",
        "transition-all duration-200 active:scale-95",
        `active:shadow-xl active:${feature.glow}`,
      ].join(" ")}
    >
      <div className={`absolute -top-4 -left-4 w-16 h-16 rounded-full bg-gradient-to-br ${feature.color} opacity-10 group-active:opacity-20 blur-xl transition-opacity`} />
      <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${feature.color} bg-opacity-20 flex items-center justify-center mb-3 shadow-lg`}>
        <Icon className="w-4 h-4 text-white" />
      </div>
      <p className="text-white font-bold text-sm leading-tight">{feature.name}</p>
      <p className="text-slate-500 text-[11px] mt-0.5">{feature.desc}</p>
    </button>
  );
}

// ─── COURSES TAB ─────────────────────────────────────────────────────────────

function CoursesTab() {
  const go = () => window.open("https://icyran.ir", "_blank");

  return (
    <div className="space-y-5">
      <div>
        <p className="text-white font-black text-lg">دوره‌های آموزشی</p>
        <p className="text-slate-500 text-xs mt-0.5">یادگیری واقعی، نتیجه حتمی</p>
      </div>

      {/* Programming Card */}
      <button
        onClick={go}
        onTouchEnd={go}
        type="button"
        className="w-full relative overflow-hidden rounded-3xl p-6 text-right bg-gradient-to-br from-blue-600/30 to-cyan-800/20 border border-blue-500/20 active:border-blue-400/40 transition-all active:scale-[0.98] group shadow-xl shadow-blue-900/30"
      >
        <div className="absolute -bottom-8 -left-8 w-40 h-40 rounded-full bg-blue-500/20 blur-3xl group-active:bg-blue-500/30 transition-all" />
        <div className="absolute top-0 right-0 text-8xl opacity-10 leading-none select-none">⚡</div>

        <div className="relative">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/40">
              <Code className="w-6 h-6 text-white" />
            </div>
            <ArrowUpRight className="w-5 h-5 text-blue-400 group-active:translate-x-0.5 group-active:-translate-y-0.5 transition-transform" />
          </div>

          <h3 className="text-white font-black text-xl mb-1">برنامه‌نویسی</h3>
          <p className="text-blue-300/70 text-xs mb-4">از صفر تا استخدام</p>

          <div className="flex flex-wrap gap-2 mb-5">
            {["HTML", "CSS", "JavaScript", "React", "PHP", "Laravel"].map(t => (
              <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-blue-200 border border-white/10">
                {t}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1"><UsersIcon className="w-3 h-3" />۱۲,۶۰۰ نفر</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" />۱۶۵ ساعت</span>
            </div>
            <span className="text-xs bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full border border-blue-400/20 font-bold flex items-center gap-1">
              <ExternalLink className="w-3 h-3" /> مشاهده
            </span>
          </div>
        </div>
      </button>

      {/* AI Card */}
      <button
        onClick={go}
        onTouchEnd={go}
        type="button"
        className="w-full relative overflow-hidden rounded-3xl p-6 text-right bg-gradient-to-br from-emerald-600/30 to-teal-800/20 border border-emerald-500/20 active:border-emerald-400/40 transition-all active:scale-[0.98] group shadow-xl shadow-emerald-900/30"
      >
        <div className="absolute -bottom-8 -left-8 w-40 h-40 rounded-full bg-emerald-500/20 blur-3xl group-active:bg-emerald-500/30 transition-all" />
        <div className="absolute top-0 right-0 text-8xl opacity-10 leading-none select-none">🧠</div>

        <div className="relative">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/40">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <ArrowUpRight className="w-5 h-5 text-emerald-400 group-active:translate-x-0.5 group-active:-translate-y-0.5 transition-transform" />
          </div>

          <h3 className="text-white font-black text-xl mb-1">هوش مصنوعی</h3>
          <p className="text-emerald-300/70 text-xs mb-4">آینده با AI رقم می‌خوره</p>

          <div className="flex flex-wrap gap-2 mb-5">
            {["Python", "TensorFlow", "PyTorch", "LLMs", "ML", "Deep Learning"].map(t => (
              <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-emerald-200 border border-white/10">
                {t}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1"><UsersIcon className="w-3 h-3" />۵,۹۰۰ نفر</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" />۱۴۵ ساعت</span>
            </div>
            <span className="text-xs bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full border border-emerald-400/20 font-bold flex items-center gap-1">
              <ExternalLink className="w-3 h-3" /> مشاهده
            </span>
          </div>
        </div>
      </button>

      {/* stats bar */}
      <div className="grid grid-cols-3 gap-2">
        {[["۱۰۰+", "دوره"], ["۱۸k+", "دانشجو"], ["۹۸٪", "رضایت"]].map(([v, l]) => (
          <Glass key={l} className="p-3 text-center">
            <p className="text-white font-black text-lg">{v}</p>
            <p className="text-slate-500 text-[10px] mt-0.5">{l}</p>
          </Glass>
        ))}
      </div>
    </div>
  );
}

// ─── PROFILE TAB ─────────────────────────────────────────────────────────────

function ProfileTab() {
  return (
    <div className="space-y-4">
      <Glass className="p-6 text-center border-t-2 border-t-cyan-400/50" glow="shadow-cyan-500/10">
        <div className="w-20 h-20 rounded-full mx-auto mb-4 bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-3xl shadow-xl shadow-cyan-500/30 float-anim">
          👨‍🎓
        </div>
        <p className="text-white font-bold text-lg">کاربر ICYRAN</p>
        <p className="text-slate-500 text-xs mt-0.5">عضویت از آذر ۱۴۰۳</p>
        <div className="flex justify-center gap-0 mt-5 divide-x divide-x-reverse divide-white/10">
          {[["۱۲", "دوره فعال"], ["۵", "تکمیل شده"], ["۱,۲۴۰", "امتیاز"]].map(([v, l]) => (
            <div key={l} className="flex-1 px-3">
              <p className="text-white font-black text-xl">{v}</p>
              <p className="text-slate-500 text-[10px] mt-0.5">{l}</p>
            </div>
          ))}
        </div>
      </Glass>

      <Glass className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <BarChart2 className="w-4 h-4 text-emerald-400" />
          <h3 className="text-white font-bold text-sm">پیشرفت دوره‌ها</h3>
        </div>
        <div className="space-y-4">
          {[["HTML & CSS", 80, "from-cyan-400 to-blue-500"], ["JavaScript", 45, "from-amber-400 to-orange-500"], ["Python", 30, "from-emerald-400 to-teal-500"]].map(([name, pct, grad]) => (
            <div key={name as string}>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-white font-medium">{name}</span>
                <span className="text-slate-400">{pct}%</span>
              </div>
              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${grad} transition-all duration-700`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Glass>
    </div>
  );
}

// ─── FEATURE PAGE ROUTER ─────────────────────────────────────────────────────

function FeaturePage({ id, onBack }: { id: string; onBack: () => void }) {
  const meta: Record<string, { title: string; Component: React.FC }> = {
    live:          { title: "لایو",          Component: LivePage },
    mentor:        { title: "منتور من",      Component: MentorPage },
    financial:     { title: "کیف پول",       Component: FinancialPage },
    competition:   { title: "رقابت‌ها",       Component: CompetitionPage },
    shuttle:       { title: "بوت کمپ",       Component: BootcampPage },
    prerequisites: { title: "ابزارها",       Component: ToolsPage },
    chatbot:       { title: "دستیار هوش مصنوعی", Component: ChatbotPage },
    "final-exam":  { title: "آزمون و گواهی", Component: ExamPage },
    challenges:    { title: "چالش‌های هفتگی", Component: ChallengesPage },
    startup:       { title: "استارتاپ و شغل", Component: StartupPage },
    projects:      { title: "پروژه‌های عملی", Component: ProjectsPage },
  };

  const page = meta[id];
  if (!page) return (
    <div className="flex flex-col items-center justify-center h-[70vh] text-center" dir="rtl">
      <BackHeader title="در حال توسعه" onBack={onBack} />
      <p className="text-5xl mb-4 opacity-40 mt-20">🚧</p>
      <p className="text-white font-bold">به زودی...</p>
    </div>
  );

  const { title, Component } = page;
  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 via-slate-950 to-slate-950 -mx-4 -mt-4 px-4 pt-4" dir="rtl">
      <BackHeader title={title} onBack={onBack} />
      <div className="pt-4 space-y-4">
        <Component />
      </div>
    </div>
  );
}

// ─── LIVE PAGE ────────────────────────────────────────────────────────────────

function LivePage() {
  return (
    <div className="space-y-4">
      <button 
        onTouchEnd={() => {}}
        type="button" 
        className="w-full relative overflow-hidden rounded-3xl p-6 text-right bg-gradient-to-br from-rose-600/30 to-red-900/20 border-2 border-rose-500/40 active:border-rose-400/60 transition-all active:scale-[0.98] group shadow-2xl shadow-rose-900/40">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-500/10 to-transparent opacity-0 group-active:opacity-100 transition-opacity" />
        <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-rose-500/20 blur-3xl" />

        <div className="relative flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500 live-dot" />
            <span className="text-rose-400 text-xs font-bold">زنده الان</span>
            <span className="text-slate-500 text-[10px]">۱۲۳ نفر</span>
          </div>
          <ArrowUpRight className="w-5 h-5 text-rose-400" />
        </div>

        <div className="relative">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-400 to-red-600 flex items-center justify-center shadow-xl shadow-rose-500/40 mb-4">
            <Radio className="w-7 h-7 text-white" />
          </div>
          <h3 className="text-white font-black text-2xl mb-1">ورود به لایو زنده</h3>
          <p className="text-rose-300/60 text-sm mb-4">الان داریم یاد می‌دیم!</p>
          <div className="flex flex-wrap gap-2">
            <Pill color="bg-rose-500/20 text-rose-300">JavaScript - پیشرفته</Pill>
            <Pill color="bg-white/10 text-slate-400">مدرس: امیر سعیدی</Pill>
          </div>
        </div>
      </button>

      <button 
        onTouchEnd={() => {}}
        type="button" 
        className="w-full relative overflow-hidden rounded-3xl p-6 text-right bg-gradient-to-br from-slate-700/40 to-slate-800/20 border border-slate-500/20 active:border-slate-400/40 transition-all active:scale-[0.98] group shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent opacity-0 group-active:opacity-100 transition-opacity" />
        <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-slate-500/10 blur-3xl" />

        <div className="relative flex items-start justify-between mb-4">
          <Pill color="bg-white/10 text-slate-400">۴۸ ویدیو</Pill>
          <ArrowUpRight className="w-5 h-5 text-slate-400" />
        </div>

        <div className="relative">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-500 to-slate-700 flex items-center justify-center shadow-xl mb-4">
            <Archive className="w-7 h-7 text-white" />
          </div>
          <h3 className="text-white font-black text-2xl mb-1">آرشیو لایوها</h3>
          <p className="text-slate-400 text-sm mb-4">تماشای لایوهای قبلی</p>
          <div className="flex flex-wrap gap-2">
            <Pill>React</Pill>
            <Pill>Python</Pill>
            <Pill>Laravel</Pill>
            <Pill>+۴۵ بیشتر</Pill>
          </div>
        </div>
      </button>
    </div>
  );
}

// ─── MENTOR PAGE ─────────────────────────────────────────────────────────────

function MentorPage() {
  return (
    <div className="space-y-3">
      <Glass className="p-4 text-center">
        <p className="text-slate-300 text-sm">با راهنمایی بهترین منتورها مسیر یادگیری را سریع‌تر طی کنید</p>
      </Glass>
      {mentors.map((m) => (
        <Glass key={m.id} className="p-4" glow="shadow-blue-500/10">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-600 flex items-center justify-center text-xl shadow-lg shadow-blue-500/30 shrink-0">
              {m.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-white font-bold text-sm">{m.name}</h3>
                  <p className="text-blue-400 text-xs">{m.spec}</p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span className="text-white text-sm font-bold">{m.rate}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                <Pill>📅 {m.exp}</Pill>
                <Pill>👥 {m.students.toLocaleString()}</Pill>
                {m.available && <Pill color="bg-emerald-500/10 text-emerald-400">آنلاین</Pill>}
              </div>
              <button type="button" className="w-full mt-3 h-9 rounded-xl bg-blue-500/20 active:bg-blue-500/30 border border-blue-500/30 text-blue-300 text-xs font-bold transition-all">
                رزرو جلسه
              </button>
            </div>
          </div>
        </Glass>
      ))}
    </div>
  );
}

// ─── FINANCIAL PAGE ───────────────────────────────────────────────────────────

function FinancialPage() {
  return (
    <div className="space-y-4">
      <Glass className="p-6 text-center border-t-2 border-t-emerald-400/50" glow="shadow-emerald-500/10">
        <p className="text-emerald-400 text-xs mb-1">موجودی کیف پول</p>
        <p className="text-white font-black text-5xl my-2">۲۵۰,۰۰۰</p>
        <p className="text-slate-500 text-xs mb-5">تومان</p>
        <div className="flex gap-2">
          <button type="button" className="flex-1 h-11 rounded-xl bg-emerald-500/20 active:bg-emerald-500/30 border border-emerald-500/30 text-emerald-300 text-sm font-bold transition-all">افزایش موجودی</button>
          <button type="button" className="flex-1 h-11 rounded-xl bg-white/5 active:bg-white/10 border border-white/10 text-white text-sm font-bold transition-all">برداشت</button>
        </div>
      </Glass>

      <Glass className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <Clock className="w-4 h-4 text-emerald-400" />
          <h3 className="text-white font-bold text-sm">تراکنش‌های اخیر</h3>
        </div>
        <div className="space-y-1">
          {[
            { date: "۱۴۰۳/۰۹/۱۵", amount: "+۵۰,۰۰۰", type: "واریز",     icon: "⬆️" },
            { date: "۱۴۰۳/۰۹/۱۰", amount: "-۲۵,۰۰۰", type: "خرید دوره", icon: "📚" },
            { date: "۱۴۰۳/۰۹/۰۵", amount: "+۱۰۰,۰۰۰",type: "هدیه",      icon: "🎁" },
          ].map((t, i) => (
            <div key={i} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
              <div className="flex items-center gap-2">
                <span className="text-lg">{t.icon}</span>
                <div>
                  <p className="text-white text-sm font-medium">{t.type}</p>
                  <p className="text-slate-500 text-[11px]">{t.date}</p>
                </div>
              </div>
              <p className={`font-bold text-sm ${t.amount.startsWith("+") ? "text-emerald-400" : "text-rose-400"}`}>
                {t.amount}
              </p>
            </div>
          ))}
        </div>
      </Glass>
    </div>
  );
}

// ─── COMPETITION PAGE ─────────────────────────────────────────────────────────

function CompetitionPage() {
  return (
    <div className="space-y-3">
      <Glass className="p-4 text-center border-t-2 border-t-amber-400/50" glow="shadow-amber-500/10">
        <p className="text-amber-400 font-bold text-base">🏆 جایزه این هفته</p>
        <p className="text-white font-black text-3xl my-1">۵۰۰,۰۰۰ تومان</p>
        <div className="flex items-center justify-center gap-1 text-slate-400 text-xs">
          <Clock className="w-3 h-3" /> ۷ روز باقی مانده
        </div>
      </Glass>

      {topUsers.map((u, i) => (
        <Glass key={u.rank} className={`p-3.5 ${i === 0 ? "border-amber-400/30" : ""}`}>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold shrink-0 shadow-lg ${
              i === 0 ? "bg-gradient-to-br from-amber-400 to-orange-500 shadow-amber-500/30" :
              i === 1 ? "bg-gradient-to-br from-slate-400 to-slate-600 shadow-slate-500/20" :
              i === 2 ? "bg-gradient-to-br from-orange-400 to-orange-700 shadow-orange-500/20" :
              "bg-white/10"
            }`}>{u.avatar}</div>
            <div className="flex-1 min-w-0">
              <p className="text-white font-bold text-sm">{u.name}</p>
              <div className="flex items-center gap-1 mt-0.5">
                <Trophy className="w-3 h-3 text-amber-400" />
                <p className="text-cyan-400 text-xs font-bold">{u.score.toLocaleString()} امتیاز</p>
              </div>
            </div>
            {u.bonus > 0 && (
              <div className="text-left shrink-0">
                <p className="text-emerald-400 font-black text-base">{(u.bonus/1000)}k</p>
                <p className="text-slate-500 text-[10px]">تومان</p>
              </div>
            )}
          </div>
        </Glass>
      ))}
    </div>
  );
}

// ─── BOOTCAMP PAGE ────────────────────────────────────────────────────────────

function BootcampPage() {
  const camps = [
    { name: "بوت کمپ فرانت‌اند", duration: "۳ ماه", price: "۲,۸۰۰,۰۰۰", start: "۱ دی", seats: 8, icon: Globe },
    { name: "بوت کمپ بک‌اند",    duration: "۳ ماه", price: "۲,۸۰۰,۰۰۰", start: "۱۵ دی", seats: 5, icon: Package },
    { name: "بوت کمپ هوش مصنوعی",duration: "۴ ماه", price: "۳,۵۰۰,۰۰۰", start: "۱ بهمن", seats: 12, icon: Brain },
  ];
  return (
    <div className="space-y-3">
      <Glass className="p-4">
        <p className="text-slate-300 text-sm text-center">آموزش فشرده و متمرکز با پروژه‌های واقعی و ضمانت استخدام</p>
      </Glass>
      {camps.map((c) => {
        const Icon = c.icon;
        return (
          <Glass key={c.name} className="p-4" glow="shadow-orange-500/10">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-400 to-amber-600 flex items-center justify-center shrink-0 shadow-lg shadow-orange-500/30">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-bold text-sm">{c.name}</h3>
                <div className="flex flex-wrap gap-2 mt-1.5">
                  <Pill>📅 {c.duration}</Pill>
                  <Pill color="bg-orange-500/10 text-orange-400">شروع {c.start}</Pill>
                  <Pill color={c.seats < 6 ? "bg-rose-500/10 text-rose-400" : "bg-emerald-500/10 text-emerald-400"}>
                    {c.seats} صندلی باقی‌مانده
                  </Pill>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <p className="text-emerald-400 font-bold text-sm">{c.price} تومان</p>
                  <button type="button" className="text-xs bg-orange-500/20 active:bg-orange-500/30 border border-orange-500/30 text-orange-300 px-3 py-1.5 rounded-lg font-bold transition-all">
                    ثبت‌نام
                  </button>
                </div>
              </div>
            </div>
          </Glass>
        );
      })}
    </div>
  );
}

// ─── TOOLS PAGE ───────────────────────────────────────────────────────────────

function ToolsPage() {
  const tools = [
    { name: "VS Code",   desc: "ویرایشگر کد حرفه‌ای",     icon: "💻", done: true },
    { name: "Node.js",   desc: "محیط اجرای JavaScript",    icon: "⚙️",  done: true },
    { name: "Git",       desc: "کنترل نسخه",               icon: "🔀", done: false },
    { name: "Python",    desc: "زبان برنامه‌نویسی AI",      icon: "🐍", done: false },
    { name: "Docker",    desc: "container سازی",            icon: "🐳", done: false },
    { name: "Postman",   desc: "تست API",                  icon: "📮", done: false },
  ];
  return (
    <div className="space-y-3">
      <Glass className="p-4">
        <div className="flex justify-between items-center">
          <p className="text-white font-bold text-sm">پیشرفت نصب ابزارها</p>
          <p className="text-emerald-400 font-bold text-sm">2/6</p>
        </div>
        <div className="mt-2 h-2 rounded-full bg-white/10 overflow-hidden">
          <div className="h-full w-1/3 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 transition-all" />
        </div>
      </Glass>
      {tools.map((t) => (
        <Glass key={t.name} className="p-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{t.icon}</span>
            <div className="flex-1">
              <p className="text-white font-bold text-sm">{t.name}</p>
              <p className="text-slate-500 text-xs">{t.desc}</p>
            </div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${t.done ? "bg-emerald-500/20 border border-emerald-500/30" : "bg-white/5 border border-white/10"}`}>
              {t.done
                ? <CheckCircle className="w-4 h-4 text-emerald-400" />
                : <p className="text-slate-500 text-xs">نه</p>}
            </div>
          </div>
        </Glass>
      ))}
    </div>
  );
}

// ─── CHATBOT PAGE ─────────────────────────────────────────────────────────────

function ChatbotPage() {
  const [messages, setMessages] = useState([
    { from: "bot", text: "سلام! دستیار هوش مصنوعی ICYRAN آماده‌ام. چه سوالی داری؟" },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  const send = () => {
    if (!input.trim()) return;
    setMessages(m => [...m,
      { from: "user", text: input },
      { from: "bot", text: "در حال پردازش پاسخ... به زودی این قابلیت فعال می‌شه!" },
    ]);
    setInput("");
    setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  return (
    <div className="flex flex-col h-[65vh]">
      <div className="flex-1 overflow-y-auto space-y-3 pb-2">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.from === "user" ? "justify-start" : "justify-end"}`}>
            <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
              m.from === "user"
                ? "bg-cyan-500/20 text-white border border-cyan-500/20 rounded-bl-sm"
                : "bg-white/10 text-slate-300 border border-white/10 rounded-br-sm"
            }`}>
              {m.text}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <div className="flex gap-2 pt-3 border-t border-white/10">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && send()}
          placeholder="سوالت رو بنویس..."
          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-cyan-500/40"
        />
        <button
          onClick={send}
          type="button"
          className="w-11 h-11 rounded-xl bg-cyan-500/20 active:bg-cyan-500/30 border border-cyan-500/30 flex items-center justify-center transition-all"
        >
          <Send className="w-4 h-4 text-cyan-400" />
        </button>
      </div>
    </div>
  );
}

// ─── EXAM PAGE ────────────────────────────────────────────────────────────────

function ExamPage() {
  const exams = [
    { title: "HTML & CSS",  status: "pass",    score: "۹۲" },
    { title: "JavaScript",  status: "pending", score: null },
    { title: "React",       status: "locked",  score: null },
  ];
  return (
    <div className="space-y-4">
      <Glass className="p-5 text-center border-t-2 border-t-amber-400/50" glow="shadow-amber-500/10">
        <GraduationCap className="w-10 h-10 text-amber-400 mx-auto mb-2" />
        <p className="text-white font-bold text-base">گواهینامه معتبر</p>
        <p className="text-slate-400 text-xs mt-1">پس از قبولی در آزمون، گواهی رسمی دریافت کنید</p>
      </Glass>
      {exams.map((e) => (
        <Glass key={e.title} className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-bold text-sm">{e.title}</p>
              <p className="text-slate-500 text-xs mt-0.5">آزمون پایان دوره</p>
            </div>
            {e.status === "pass"    && <Pill color="bg-emerald-500/10 text-emerald-400">✓ قبول — {e.score}</Pill>}
            {e.status === "pending" && <button type="button" className="text-xs bg-amber-500/20 active:bg-amber-500/30 border border-amber-500/30 text-amber-300 px-3 py-1.5 rounded-lg font-bold transition-all">شرکت در آزمون</button>}
            {e.status === "locked"  && <Pill color="bg-white/5 text-slate-600">🔒 قفل</Pill>}
          </div>
        </Glass>
      ))}
    </div>
  );
}

// ─── CHALLENGES PAGE ──────────────────────────────────────────────────────────

function ChallengesPage() {
  const challenges = [
    { title: "ساخت ماشین حساب با JS", reward: "۵۰,۰۰۰", ends: "۳ روز", level: "مقدماتی", participants: 234 },
    { title: "ساخت API با Laravel",    reward: "۱۰۰,۰۰۰",ends: "۵ روز", level: "متوسط",   participants: 89 },
    { title: "مدل پیش‌بینی با ML",     reward: "۲۰۰,۰۰۰",ends: "۷ روز", level: "پیشرفته", participants: 45 },
  ];
  return (
    <div className="space-y-3">
      <Glass className="p-4 text-center">
        <p className="text-slate-300 text-sm">هر هفته چالش‌های جدید — بهترین‌ها جایزه می‌گیرن!</p>
      </Glass>
      {challenges.map((c) => (
        <Glass key={c.title} className="p-4" glow="shadow-pink-500/10">
          <div className="flex items-start justify-between gap-2 mb-3">
            <h3 className="text-white font-bold text-sm leading-tight">{c.title}</h3>
            <Pill color="bg-pink-500/10 text-pink-400">{c.level}</Pill>
          </div>
          <div className="flex flex-wrap gap-2 mb-3">
            <Pill><Clock className="w-3 h-3" />{c.ends} مانده</Pill>
            <Pill><UsersIcon className="w-3 h-3" />{c.participants} شرکت‌کننده</Pill>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-emerald-400 font-bold text-sm">🏆 {c.reward} تومان</p>
            <button type="button" className="text-xs bg-pink-500/20 active:bg-pink-500/30 border border-pink-500/30 text-pink-300 px-3 py-1.5 rounded-lg font-bold transition-all">
              شرکت در چالش
            </button>
          </div>
        </Glass>
      ))}
    </div>
  );
}

// ─── STARTUP PAGE ─────────────────────────────────────────────────────────────

function StartupPage() {
  const jobs = [
    { title: "فرانت‌اند دولوپر",    company: "دیجی‌کالا",  salary: "۱۸–۲۵M", remote: true,  tags: ["React", "TypeScript"] },
    { title: "بک‌اند دولوپر",       company: "اسنپ",       salary: "۲۰–۳۰M", remote: false, tags: ["Laravel", "MySQL"] },
    { title: "ML Engineer",          company: "کار��وم",     salary: "۲۵–۴۰M", remote: true,  tags: ["Python", "TensorFlow"] },
  ];
  return (
    <div className="space-y-3">
      <Glass className="p-4 text-center border-t-2 border-t-green-400/50">
        <p className="text-slate-300 text-sm">فرصت‌های شغلی انحصاری برای دانشجویان ICYRAN</p>
      </Glass>
      {jobs.map((j) => (
        <Glass key={j.title} className="p-4" glow="shadow-green-500/10">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="text-white font-bold text-sm">{j.title}</h3>
              <p className="text-slate-400 text-xs mt-0.5">{j.company}</p>
            </div>
            {j.remote && <Pill color="bg-green-500/10 text-green-400">ریموت</Pill>}
          </div>
          <div className="flex flex-wrap gap-2 mb-3">
            {j.tags.map(t => <Pill key={t}>{t}</Pill>)}
          </div>
          <div className="flex items-center justify-between">
            <p className="text-emerald-400 font-bold text-sm">{j.salary} تومان/ماه</p>
            <button type="button" className="text-xs bg-green-500/20 active:bg-green-500/30 border border-green-500/30 text-green-300 px-3 py-1.5 rounded-lg font-bold transition-all">
              ارسال رزومه
            </button>
          </div>
        </Glass>
      ))}
    </div>
  );
}

// ─── PROJECTS PAGE ────────────────────────────────────────────────────────────

function ProjectsPage() {
  const projects = [
    { title: "فروشگاه آنلاین",   tech: ["React", "Node"],        level: "متوسط",   students: 1200 },
    { title: "چت‌بات هوشمند",    tech: ["Python", "OpenAI"],    level: "پیشرفته",  students: 450 },
    { title: "داشبورد مدیریتی",  tech: ["Next.js", "Supabase"], level: "پیشرفته",  students: 780 },
    { title: "اپلیکیشن آب‌وهوا", tech: ["HTML", "CSS", "JS"],   level: "مقدماتی",  students: 3200 },
  ];
  return (
    <div className="space-y-3">
      {projects.map((p) => (
        <Glass key={p.title} className="p-4" glow="shadow-blue-500/10">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-white font-bold text-sm">{p.title}</h3>
            <Pill>{p.level}</Pill>
          </div>
          <div className="flex flex-wrap gap-2 mb-3">
            {p.tech.map(t => <Pill key={t} color="bg-blue-500/10 text-blue-400">{t}</Pill>)}
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-500 text-xs flex items-center gap-1">
              <UsersIcon className="w-3 h-3" />{p.students.toLocaleString()} نفر ساختن
            </span>
            <button type="button" className="text-xs bg-blue-500/20 active:bg-blue-500/30 border border-blue-500/30 text-blue-300 px-3 py-1.5 rounded-lg font-bold transition-all">
              شروع پروژه
            </button>
          </div>
        </Glass>
      ))}
    </div>
  );
}
