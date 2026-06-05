"use client";
import { useState, useEffect, useCallback, useMemo } from "react";
import dynamic from "next/dynamic";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Home,
  BookOpen,
  User,
  Play,
  Clock,
  Trophy,
  Rocket,
  Target,
  Users,
  Settings,
  CreditCard,
  ArrowRight,
  Award,
  Code,
  Gamepad2,
  Brain,
  Briefcase,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
} from "lucide-react";
// AnimatedCounter removed - not available






const courseCategories = [
  {
    id: "programming",
    name: "برنامه‌نویسی",
    icon: Code,
    color: "from-cyan-400 via-blue-400 to-sky-400",
    bgColor: "bg-gradient-to-r from-cyan-500 to-blue-500",
    description: "یادگیری برنامه‌نویسی از صفر تا صد",
    courses: [
      {
        id: "html",
        title: "آموزش HTML",
        thumbnail:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/HTML5_logo_and_wordmark.svg/512px-HTML5_logo_and_wordmark.svg.png",
        description: "یادگیری کامل HTML5 از مقدماتی تا پیشرفته",
        duration: "25 ساعت",
        students: 3200,
        level: "مقدماتی",
        mentor: "استاد احمدی",
        price: "رایگان",
        videos: [
          {
            id: 1,
            title: "مقدمه HTML",
            duration: "15:30",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 2,
            title: "تگ‌های HTML",
            duration: "22:45",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 3,
            title: "فرم‌ها در HTML",
            duration: "18:20",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 4,
            title: "جداول HTML",
            duration: "20:15",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 5,
            title: "HTML5 پیشرفته",
            duration: "25:40",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
        ],
      },
      {
        id: "css",
        title: "آموزش CSS",
        thumbnail:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/CSS3_logo_and_wordmark.svg/512px-CSS3_logo_and_wordmark.svg.png",
        description: "طراحی وب حرفه‌ای با CSS3",
        duration: "30 ساعت",
        students: 2800,
        level: "مقدماتی تا متوسط",
        mentor: "استاد رضایی",
        price: "رایگان",
        videos: [
          {
            id: 1,
            title: "مقدمه CSS",
            duration: "16:30",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 2,
            title: "Selectors و Properties",
            duration: "24:15",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 3,
            title: "Flexbox",
            duration: "28:45",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 4,
            title: "Grid Layout",
            duration: "26:30",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 5,
            title: "انیمیشن و Transitions",
            duration: "22:20",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 6,
            title: "Responsive Design",
            duration: "30:10",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
        ],
      },
      {
        id: "javascript",
        title: "آموزش JavaScript",
        thumbnail:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Unofficial_JavaScript_logo_2.svg/512px-Unofficial_JavaScript_logo_2.svg.png",
        description: "برنامه‌نویسی تعاملی با جاوااسکریپت",
        duration: "45 ساعت",
        students: 2500,
        level: "متوسط",
        mentor: "استاد محمدی",
        price: "1,500,000 تومان",
        videos: [
          {
            id: 1,
            title: "مقدمه JavaScript",
            duration: "18:30",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 2,
            title: "متغیرها و انواع داده",
            duration: "25:15",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 3,
            title: "توابع و Scope",
            duration: "30:45",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 4,
            title: "DOM Manipulation",
            duration: "28:20",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 5,
            title: "Event Handling",
            duration: "26:40",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 6,
            title: "Async/Await و Promises",
            duration: "32:15",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 7,
            title: "ES6+ Features",
            duration: "29:30",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
        ],
      },
      {
        id: "php",
        title: "آموزش PHP",
        thumbnail:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/512px-PHP-logo.svg.png",
        description: "برنامه‌نویسی سمت سرور با PHP",
        duration: "40 ساعت",
        students: 1800,
        level: "متوسط تا پیشرفته",
        mentor: "استاد کریمی",
        price: "1,800,000 تومان",
        videos: [
          {
            id: 1,
            title: "مقدمه PHP",
            duration: "20:30",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 2,
            title: "متغیرها و آرایه‌ها",
            duration: "24:15",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 3,
            title: "توابع و کلاس‌ها",
            duration: "28:45",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 4,
            title: "کار با پایگاه داده MySQL",
            duration: "35:20",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 5,
            title: "فرم‌ها و اعتبارسنجی",
            duration: "26:40",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 6,
            title: "Session و Cookie",
            duration: "22:15",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
        ],
      },
    ],
  },
  {
    id: "ai",
    name: "هوش مصنوعی",
    icon: Brain,
    color: "from-blue-400 via-indigo-400 to-violet-400",
    bgColor: "bg-gradient-to-r from-blue-500 to-indigo-500",
    description: "یادگیری هوش مصنوعی و یادگیری ماشین",
    courses: [
      {
        id: "python-ai",
        title: "پایتون برای AI",
        thumbnail:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Python-logo-notext.svg/512px-Python-logo-notext.svg.png",
        description: "مقدمات پایتو���� برای هوش مصنوعی",
        duration: "35 ساعت",
        students: 2100,
        level: "مقدماتی",
        mentor: "دکتر محمدی",
        price: "2,000,000 تومان",
        videos: [
          {
            id: 1,
            title: "مقدمه پایتون",
            duration: "18:30",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 2,
            title: "NumPy و Pandas",
            duration: "28:15",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 3,
            title: "Matplotlib و Visualization",
            duration: "24:45",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 4,
            title: "مقدمات آمار و احتمال",
            duration: "30:20",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
        ],
      },
      {
        id: "machine-learning",
        title: "یادگیری ماشین",
        thumbnail:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Artificial_intelligence_%28AI%29_concept_-_Illustration_of_a_robot_with_a_brain_made_of_circuits.svg/512px-Artificial_intelligence_%28AI%29_concept_-_Illustration_of_a_robot_with_a_brain_made_of_circuits.svg.png",
        description: "الگوریتم‌های یادگیری ماشین",
        duration: "50 ساعت",
        students: 1600,
        level: "متوسط",
        mentor: "دکتر احمدی",
        price: "2,500,000 تومان",
        videos: [
          {
            id: 1,
            title: "مقدمه Machine Learning",
            duration: "22:30",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 2,
            title: "Regression",
            duration: "32:15",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 3,
            title: "Classification",
            duration: "35:45",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 4,
            title: "Clustering",
            duration: "28:20",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 5,
            title: "Neural Networks",
            duration: "40:10",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
        ],
      },
      {
        id: "deep-learning",
        title: "یادگیری عمیق",
        thumbnail:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Synapse_diagram.svg/512px-Synapse_diagram.svg.png",
        description: "شبکه‌های عصبی عمیق و CNN",
        duration: "60 ساعت",
        students: 1200,
        level: "پیشرفته",
        mentor: "دکتر رضایی",
        price: "3,000,000 تومان",
        videos: [
          {
            id: 1,
            title: "مقدمه Deep Learning",
            duration: "25:30",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 2,
            title: "CNN و Image Processing",
            duration: "38:15",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 3,
            title: "RNN و LSTM",
            duration: "42:45",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 4,
            title: "Transfer Learning",
            duration: "35:20",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 5,
            title: "GANs",
            duration: "40:40",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
        ],
      },
      {
        id: "nlp",
        title: "پردازش زبان طبیعی",
        thumbnail:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Natural_language_processing_%28NLP%29_word_cloud.svg/512px-Natural_language_processing_%28NLP%29_word_cloud.svg.png",
        description: "NLP و کار با متن",
        duration: "45 ساعت",
        students: 980,
        level: "پیشرفته",
        mentor: "دکتر نوری",
        price: "2,800,000 تومان",
        videos: [
          {
            id: 1,
            title: "مقدمه NLP",
            duration: "20:30",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 2,
            title: "Tokenization و Preprocessing",
            duration: "28:15",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 3,
            title: "Word Embeddings",
            duration: "32:45",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
          {
            id: 4,
            title: "Transformers و BERT",
            duration: "45:20",
            src: "https://www.w3schools.com/html/mov_bbb.mp4",
          },
        ],
      },
    ],
  },
];


const homeFeatures = [
  {
    name: "منتور من",
    icon: Users,
    color: "text-fuchsia-400",
    bgColor: "bg-gradient-to-br from-fuchsia-500/20 to-pink-500/20",
    action: "mentor",
    description: "چت با منتورها",
    badge: "جدید",
  },
  {
    name: "بخش مالی",
    icon: CreditCard,
    color: "text-emerald-400",
    bgColor: "bg-gradient-to-br from-emerald-500/20 to-green-500/20",
    action: "financial",
    description: "کیف پول و تراکنش‌ها",
    badge: "پرکاربرد",
  },
  {
    name: "بوت کمپ آیسیران",
    icon: Rocket,
    color: "text-orange-400",
    bgColor: "bg-gradient-to-br from-orange-500/20 to-red-500/20",
    action: "shuttle",
    description: "دوره رایگان 3 روزه",
    badge: "رایگان",
  },
  {
    name: "نصب پیش‌نیازها",
    icon: Settings,
    color: "text-teal-400",
    bgColor: "bg-gradient-to-br from-teal-500/20 to-cyan-500/20",
    action: "prerequisites",
    description: "راه‌اندازی ابزارها",
    badge: "مهم",
  },
  {
    name: "چت بات هوش مصنوعی",
    icon: Brain,
    color: "text-violet-400",
    bgColor: "bg-gradient-to-br from-violet-500/20 to-purple-500/20",
    action: "chatbot",
    description: "دستیار هوشمند",
    badge: "AI",
  },
  {
    name: "آزمون بعد دوره",
    icon: GraduationCap,
    color: "text-indigo-400",
    bgColor: "bg-gradient-to-br from-indigo-500/20 to-blue-500/20",
    action: "final-exam",
    description: "گواهینامه رسمی",
    badge: "گواهی",
  },
  {
    name: "لایو ها",
    icon: Play,
    color: "text-rose-400",
    bgColor: "bg-gradient-to-br from-rose-500/20 to-pink-500/20",
    action: "live",
    description: "کلاس‌های زنده",
    badge: "🔴 زنده",
  },
  {
    name: "چالش ها",
    icon: Gamepad2,
    color: "text-yellow-400",
    bgColor: "bg-gradient-to-br from-yellow-500/20 to-amber-500/20",
    action: "challenges",
    description: "مسابقات برنامه‌نویسی",
    badge: "جایزه",
  },
  {
    name: "ثبت نام",
    icon: User,
    color: "text-lime-400",
    bgColor: "bg-gradient-to-br from-lime-500/20 to-green-500/20",
    action: "register",
    description: "عضویت در پلتفرم",
    badge: "رایگان",
  },
  {
    name: "استارتاپ",
    icon: Briefcase,
    color: "text-purple-400",
    bgColor: "bg-gradient-to-br from-purple-500/20 to-fuchsia-500/20",
    action: "startup",
    description: "ایده‌های کسب‌وکار",
    badge: "کسب‌وکار",
  },
  {
    name: "پروژه ها",
    icon: Code,
    color: "text-sky-400",
    bgColor: "bg-gradient-to-br from-sky-500/20 to-cyan-500/20",
    action: "projects",
    description: "پروژه‌های عملی",
    badge: "عملی",
  },
  {
    name: "گواهینامه",
    icon: Award,
    color: "text-amber-400",
    bgColor: "bg-gradient-to-br from-amber-500/20 to-orange-500/20",
    action: "certificates",
    description: "مدارک معتبر",
    badge: "معتبر",
  },
];

const LOGO_URL = "";

  const LoadingScreen = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 flex items-center justify-center z-50">
      <div className="hidden lg:block absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-2xl animate-pulse animation-delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-sky-500/5 rounded-full blur-2xl animate-pulse animation-delay-500"></div>
      </div>
      <div className="relative text-center space-y-8">
        <div className="space-y-4">
          <div className="w-32 h-32 mx-auto bg-gradient-to-r from-cyan-400 via-blue-400 to-sky-400 rounded-3xl flex items-center justify-center relative shadow-2xl shadow-cyan-500/50 overflow-hidden">
            <img
              src={LOGO_URL || "/placeholder.svg"}
              alt="ICYRAN Logo"
              className="w-full h-full object-cover"
            />
            <div className="absolute -top-2 -right-2 text-2xl animate-bounce">
              ❄️
            </div>
            <div className="absolute -bottom-2 -left-2 text-xl animate-pulse">
              💎
            </div>
          </div>
          <div className="space-y-2">
            <h1 className="text-5xl font-black bg-gradient-to-r from-cyan-300 via-blue-300 to-sky-300 bg-clip-text text-transparent">
              ICYRAN
            </h1>
            <p className="text-slate-300 text-lg">
              آکادمی برنامه‌نویسی و هوش مصنوعی آیسیران
            </p>
          </div>
        </div>
        <div className="w-80 mx-auto space-y-3">
          <div className="w-full bg-slate-800/50 rounded-full h-2.5 overflow-hidden border border-slate-700/50">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 via-blue-400 to-sky-400 rounded-full transition-all duration-100 ease-out shadow-lg shadow-cyan-500/50"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-sm text-slate-400">
            <span>در حال بارگذاری...</span>
            <span className="font-mono">{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function ICYRANDashboard() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("home");
  const [selectedCategory, setSelectedCategory] = useState<
    (typeof courseCategories)[0] | null
  >(null);
  const [selectedCourse, setSelectedCourse] = useState<any>(null);
  const [isWatchingVideo, setIsWatchingVideo] = useState(false);
  const [currentVideo, setCurrentVideo] = useState<any>(null);
  const [activeFeature, setActiveFeature] = useState<string | null>(null);
  const [customVideoSrc, setCustomVideoSrc] = useState("");
  const [showCompetitionLeaderboard, setShowCompetitionLeaderboard] = useState<
    string | null
  >(null);
  const [showDailyNotification, setShowDailyNotification] = useState(false);

  const competitionLeaderboards = {
    shuttle: [
      {
        rank: 1,
        name: "علی رضایی",
        avatar: "ع",
        score: 9800,
        badge: "🚀",
        bonus: 100000,
      },
      {
        rank: 2,
        name: "مریم احمدی",
        avatar: "م",
        score: 9500,
        badge: "🌟",
        bonus: 75000,
      },
      {
        rank: 3,
        name: "رضا محمدی",
        avatar: "ر",
        score: 9200,
        badge: "🏆",
        bonus: 50000,
      },
      {
        rank: 4,
        name: "سارا کریمی",
        avatar: "س",
        score: 8900,
        badge: "✨",
        bonus: 0,
      },
      {
        rank: 5,
        name: "حسن نوری",
        avatar: "ح",
        score: 8750,
        badge: "🏅",
        bonus: 0,
      },
      {
        rank: 6,
        name: "پریسا شجاعی",
        avatar: "پ",
        score: 8500,
        badge: "💡",
        bonus: 0,
      },
      {
        rank: 7,
        name: "کیوان یوسفی",
        avatar: "ک",
        score: 8300,
        badge: "⭐",
        bonus: 0,
      },
      {
        rank: 8,
        name: "نازنین زارع",
        avatar: "ن",
        score: 8100,
        badge: "💎",
        bonus: 0,
      },
      {
        rank: 9,
        name: "امیر جعفری",
        avatar: "ا",
        score: 7950,
        badge: "🔥",
        bonus: 0,
      },
      {
        rank: 10,
        name: "زهرا اکبری",
        avatar: "ز",
        score: 7800,
        badge: "🥇",
        bonus: 0,
      },
    ],
    main: [
      {
        rank: 1,
        name: "استاد احمدی",
        avatar: "ا",
        score: 12450,
        badge: "🔥",
        bonus: 0,
      },
      {
        rank: 2,
        name: "دکتر محمدی",
        avatar: "د",
        score: 11980,
        badge: "⭐",
        bonus: 0,
      },
      {
        rank: 3,
        name: "استاد رضایی",
        avatar: "ا",
        score: 11500,
        badge: "🏆",
        bonus: 0,
      },
      {
        rank: 4,
        name: "دکتر کریمی",
        avatar: "د",
        score: 11200,
        badge: "🚀",
        bonus: 0,
      },
      {
        rank: 5,
        name: "استاد نوری",
        avatar: "ا",
        score: 10950,
        badge: "🌟",
        bonus: 0,
      },
      {
        rank: 6,
        name: "دکتر حسینی",
        avatar: "د",
        score: 10700,
        badge: "💡",
        bonus: 0,
      },
      {
        rank: 7,
        name: "استاد فلاح",
        avatar: "ا",
        score: 10550,
        badge: "🏅",
        bonus: 0,
      },
      {
        rank: 8,
        name: "مهندس عباسی",
        avatar: "م",
        score: 10300,
        badge: "💎",
        bonus: 0,
      },
      {
        rank: 9,
        name: "خانم یوسفی",
        avatar: "خ",
        score: 10150,
        badge: "✨",
        bonus: 0,
      },
      {
        rank: 10,
        name: "آقای زمانی",
        avatar: "آ",
        score: 9900,
        badge: "🥇",
        bonus: 0,
      },
    ],
  };

  useEffect(() => {
    // بازیابی کل state کاربر از localStorage
    const savedState = localStorage.getItem("userNavigationState");
    if (savedState) {
      try {
        const state = JSON.parse(savedState);
        if (state.activeTab) setActiveTab(state.activeTab);
        if (state.selectedCategory) setSelectedCategory(state.selectedCategory);
        if (state.selectedCourse) setSelectedCourse(state.selectedCourse);
        if (state.isWatchingVideo !== undefined) setIsWatchingVideo(state.isWatchingVideo);
        if (state.currentVideo) setCurrentVideo(state.currentVideo);
        if (state.activeFeature) setActiveFeature(state.activeFeature);
      } catch (e) {
        console.log("Failed to restore state");
      }
    }

    // نمایش پیام روزانه یکبار در روز
    const today = new Date().toDateString();
    const lastNotificationDate = localStorage.getItem("lastDailyNotification");
    if (lastNotificationDate !== today) {
      setShowDailyNotification(true);
      localStorage.setItem("lastDailyNotification", today);
      setTimeout(() => setShowDailyNotification(false), 5000);
    }
    
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  // ذخیره تمام state در localStorage هر وقت تغییر کرد
  useEffect(() => {
    const stateToSave = {
      activeTab,
      selectedCategory,
      selectedCourse,
      isWatchingVideo,
      currentVideo,
      activeFeature,
    };
    localStorage.setItem("userNavigationState", JSON.stringify(stateToSave));
  }, [activeTab, selectedCategory, selectedCourse, isWatchingVideo, currentVideo, activeFeature]);

  // تعریف renderBackButton قبل از شرط‌ها (قوانین Hooks)
  const renderBackButton = useCallback(
    (onClick: () => void, label = "بازگشت") => (
      <Button
        onClick={onClick}
        className="bg-white/10 backdrop-blur-sm text-white border border-white/20 hover:bg-white/20 rounded-2xl px-6 py-3 transition-all duration-300 hover:scale-105"
      >
        <ArrowRight className="w-5 h-5 ml-2" />
        {label}
      </Button>
    ),
    [],
  );



  const handleFeatureClick = (action: string) => {
    setActiveFeature(action);
    setIsWatchingVideo(false);
    setSelectedCategory(null);
    setSelectedCourse(null);
  };

  const handleCategoryClick = (category: (typeof courseCategories)[0]) => {
    setSelectedCategory(category);
    setSelectedCourse(null);
    setIsWatchingVideo(false);
    setActiveFeature(null);
  };

  const handleCourseClick = (course: any) => {
    setSelectedCourse(course);
    setIsWatchingVideo(false);
  };

  const handleVideoClick = (video: any, videoIndex: number) => {
    setCurrentVideo({
      ...video,
      courseTitle: selectedCourse.title,
      mentor: selectedCourse.mentor,
      videoIndex,
      totalVideos: selectedCourse.videos.length,
    });
    setIsWatchingVideo(true);
  };

  const dailyMessages = [
    "امروز قوی‌تر کار کن، هکر آینده! 🚀",
    "هر کد جدید، مهارت جدید! ⚡",
    "خیال تو برای موفقیت کافیه! 💡",
    "یادگیری ادامه‌دار، موفقیت دائمی! 🎯",
  ];

  const randomMessage = dailyMessages[Math.floor(Math.random() * dailyMessages.length)];

  const renderHome = () => (
    <div className="space-y-12 pb-24 relative">
      {/* Daily Notification */}
      {showDailyNotification && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#58dada] via-[#2a7f8f] to-[#1a5a7a] rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative bg-[#0f1e2e] border-2 border-[#58dada]/80 rounded-2xl px-6 py-4 shadow-2xl shadow-[#2a7f8f]/40 backdrop-blur-xl max-w-md mx-auto">
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#58dada] rounded-full"></div>
              <div className="absolute -bottom-1 left-1/4 w-1.5 h-1.5 bg-[#2a7f8f] rounded-full"></div>
              <div className="absolute -bottom-1 right-1/4 w-1.5 h-1.5 bg-[#1a5a7a] rounded-full"></div>
              <p className="text-center text-white font-bold text-lg drop-shadow-lg">
                {randomMessage}
              </p>
              <p className="text-center text-[#9ad9d9] text-xs mt-2 font-medium">
                خوشامدید در اکادمی آیسیران 🎓
              </p>
            </div>
          </div>
        </div>
      )}
      {/* ============================================= */}
      {/* بک گراند قسمت خانه - شروع */}
      {/* ============================================= */}
      <div className="hidden lg:block fixed inset-0 overflow-hidden pointer-events-none">
        {/* Base matte oil blue background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f1e2e] via-[#1a3a4a] to-[#0a1820]"></div>
        {/* Subtle radial glow - top right - oil blue tint */}
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-[#2a7f8f]/15 rounded-full blur-[80px]"></div>
        {/* Subtle radial glow - bottom left */}
        <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] bg-[#1f5a6a]/12 rounded-full blur-[60px]"></div>
        {/* Very subtle center glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#164555]/15 rounded-full blur-[100px]"></div>
        {/* Code pattern overlay with programming symbols */}
        <div className="hidden lg:block absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_1px_1px,_#58dada_0.5px,_transparent_0.5px)] bg-[size:40px_40px]"></div>
      </div>
      {/* ============================================= */}
      {/* بک گراند قسمت خانه - پایان */}
      {/* ============================================= */}

      <div className="relative z-10 grid lg:grid-cols-2 gap-8 items-center overflow-hidden rounded-3xl p-6 md:p-10 bg-gradient-to-br from-[#0f1e2e] via-[#1a3a4a]/40 to-[#0a1820] backdrop-blur-2xl border border-[#2a7f8f]/70 shadow-2xl shadow-[#1a5a7a]/30">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#2a7f8f]/20 via-transparent to-[#1a5a7a]/15 animate-pulse-slow"></div>

        {/* Code snippet pattern */}
        <div className="absolute inset-0 opacity-[0.05]">
          <div className="absolute inset-0 bg-[radial-gradient(circle,_#58dada_1px,_transparent_1px)] bg-[size:30px_30px]"></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-4 left-4 w-16 h-16 bg-[#2a7f8f]/25 rounded-full blur-lg animate-float"></div>
        <div className="absolute bottom-4 right-4 w-20 h-20 bg-[#1a5a7a]/25 rounded-full blur-lg animate-float animation-delay-2000"></div>

        {/* Left Content */}
        <div className="relative z-10 order-1 text-center space-y-6">
          <div className="space-y-4">
            {/* ICYRAN Title */}
            <div className="relative">
              <h1 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-white via-[#58dada] to-[#7dd3d3] bg-clip-text text-transparent tracking-tight leading-none">
                ICYRAN
              </h1>

              {/* Subtle shine effect */}
              <div className="absolute -bottom-3 left-1/3 right-1/3 h-px bg-gradient-to-r from-transparent via-[#58dada]/80 to-transparent">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent animate-shine opacity-70"></div>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xl md:text-2xl text-gray-200 font-light tracking-wide">
                آکادمی برنامه‌نویسی و هوش مصنوعی
              </p>
              <p className="text-base md:text-lg text-gray-300/80 max-w-md mx-auto leading-relaxed font-light">
                مسیر یادگیری خود را با بهترین منتورها آغاز کنید
              </p>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="flex justify-center gap-4 pt-6">
            {[
              { tech: "JS", color: "green", icon: "⚡" },
              { tech: "React", color: "emerald", icon: "⚛️" },
              { tech: "Python", color: "lime", icon: "🐍" },
              { tech: "AI", color: "teal", icon: "🧠" },
            ].map((item, i) => (
              <div key={i} className="relative group">
                <div
                  className={`w-16 h-16 bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl flex flex-col items-center justify-center border border-${item.color}-700/50 shadow-lg backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-${item.color}-500/70 group-hover:shadow-${item.color}-700/40`}
                >
                  <span className="text-sm mb-0.5">{item.icon}</span>
                  <span className="text-xs font-semibold text-gray-200">
                    {item.tech}
                  </span>
                </div>
                {/* Hover glow */}
                <div
                  className={`absolute inset-0 bg-${item.color}-700/30 rounded-xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`}
                ></div>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="pt-6">
            <button className="px-8 py-3 bg-gradient-to-r from-green-800 to-emerald-800 rounded-xl font-semibold text-white text-sm shadow-lg transform hover:scale-105 hover:shadow-green-700/40 transition-all duration-300 border border-green-600/50">
              شروع یادگیری
            </button>
          </div>
        </div>

        {/* Right Content - Circular Logo */}
        <div className="relative z-10 order-2 flex justify-center">
          <div className="relative">
            {/* Circular Logo Container */}
            <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full bg-gradient-to-br from-[#0f1e2e] to-[#1a3a4a] border border-[#2a7f8f]/70 shadow-xl shadow-[#2a7f8f]/30 backdrop-blur-sm flex items-center justify-center overflow-hidden group">
              {/* Animated Background */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,currentColor_1px,transparent_1px)] bg-[size:20px_20px] animate-pulse-slow"></div>
              </div>

              {/* Circular Logo Image - Enhanced Visibility */}
              <div className="relative z-10 w-36 h-36 md:w-44 md:h-44 rounded-full flex items-center justify-center overflow-hidden">
                {/* Circular Image with Enhanced Visibility */}
                <img
                  src="https://uploadkon.ir/uploads/bf6009_26ChatGPT-Image-Dec-9-2025-05-26-00-PM.png"
                  alt="ICYRAN Logo"
                  className="w-full h-full object-cover rounded-full transform group-hover:scale-105 transition-transform duration-300 brightness-110 contrast-110 saturate-110"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = "none";
                    (target.nextSibling as HTMLElement).style.display = "flex";
                  }}
                />
              {/* Fallback Circular Logo */}
                <div className="w-full h-full bg-gradient-to-br from-[#2a7f8f] to-[#1a5a7a] rounded-full flex items-center justify-center shadow-lg hidden">
                  <span className="text-2xl md:text-3xl font-black text-white">
                    I
                  </span>
                </div>
              </div>

              {/* Color Overlay Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#2a7f8f]/15 to-[#1a5a7a]/10 rounded-full mix-blend-overlay group-hover:opacity-50 transition-opacity duration-300"></div>

              {/* Circular Border Animation */}
              <div className="absolute inset-0 border-2 border-transparent border-t-[#58dada] border-r-[#2a7f8f] rounded-full animate-spin-slow opacity-70"></div>
              <div className="absolute inset-2 border-2 border-transparent border-b-[#2a7f8f] border-l-[#58dada] rounded-full animate-spin-slow-reverse opacity-50"></div>

              {/* Corner Dots - Circular */}
              <div className="absolute top-4 left-4 w-2 h-2 bg-[#58dada] rounded-full animate-pulse"></div>
              <div className="absolute top-4 right-4 w-2 h-2 bg-[#2a7f8f] rounded-full animate-pulse animation-delay-500"></div>
              <div className="absolute bottom-4 left-4 w-2 h-2 bg-[#2a7f8f] rounded-full animate-pulse animation-delay-1000"></div>
              <div className="absolute bottom-4 right-4 w-2 h-2 bg-[#58dada] rounded-full animate-pulse animation-delay-1500"></div>
            </div>

            {/* Orbiting Elements */}
            {[
              { tech: "⚡", color: "green", size: "w-10 h-10", orbit: "100px" },
              { tech: "⚛️", color: "emerald", size: "w-8 h-8", orbit: "85px" },
              { tech: "🐍", color: "lime", size: "w-9 h-9", orbit: "70px" },
            ].map((item, i) => (
              <div
                key={i}
                className={`absolute ${item.size} bg-gray-900 border border-${item.color}-700/50 rounded-full flex items-center justify-center shadow-lg animate-orbit`}
                style={{
                  animationDelay: `${i * 1.2}s`,
                  animationDuration: "8s",
                }}
              >
                <span className="text-xs">{item.tech}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Floating Dots */}
        <div className="absolute top-6 right-10 w-1.5 h-1.5 bg-green-400/70 rounded-full animate-bounce"></div>
        <div className="absolute bottom-8 left-12 w-1 h-1 bg-emerald-400/70 rounded-full animate-bounce animation-delay-1000"></div>
        <div className="absolute top-12 left-10 w-1 h-1 bg-white/60 rounded-full animate-bounce animation-delay-500"></div>

        {/* Code Elements */}
        <div className="absolute bottom-6 right-6 text-[#58dada]/60 font-mono text-xs animate-pulse">
          {"</>"}
        </div>
        <div className="absolute top-6 left-6 text-[#2a7f8f]/60 font-mono text-xs animate-pulse animation-delay-1500">
          {"=>"}
        </div>

        <style jsx>{``}</style>
      </div>

      <div className="space-y-12 relative z-10">
        <div className="text-center space-y-6">
          <div className="flex items-center justify-center gap-4">
            <div className="h-1.5 w-24 bg-gradient-to-r from-transparent via-[#58dada] to-[#2a7f8f] rounded-full shadow-lg shadow-[#2a7f8f]/60"></div>
            <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-[#58dada] via-[#2a7f8f] to-[#1a5a7a] bg-clip-text text-transparent drop-shadow-lg">
              دسترسی سریع
            </h2>
            <div className="h-1.5 w-24 bg-gradient-to-l from-transparent via-[#2a7f8f] to-[#1a5a7a] rounded-full shadow-lg shadow-[#1a5a7a]/60"></div>
          </div>
          <p className="text-[#9ad9d9] text-base md:text-xl font-medium">
            به تمام امکانات پلتفرم دسترسی داشته باشید
          </p>
          <div className="flex justify-center gap-2">
            <div className="w-2.5 h-2.5 bg-[#58dada] rounded-full animate-pulse shadow-lg shadow-[#58dada]/80"></div>
            <div className="w-2.5 h-2.5 bg-[#2a7f8f] rounded-full animate-pulse animation-delay-300 shadow-lg shadow-[#2a7f8f]/80"></div>
            <div className="w-2.5 h-2.5 bg-[#1a5a7a] rounded-full animate-pulse animation-delay-500 shadow-lg shadow-[#1a5a7a]/80"></div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto">
          {/* All Views - Desktop Layout for All Screen Sizes */}
          <div className="space-y-8">
            {/* 4 Large Boxes */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {homeFeatures.slice(0, 4).map((feature, index) => (
                <div
                  key={index}
                  onClick={() => handleFeatureClick(feature.action)}
                  className="group relative cursor-pointer h-full"
                >
                  {/* Main Container */}
                  <div
                    className={`relative h-full min-h-[240px] sm:min-h-[340px] backdrop-blur-xl rounded-3xl border-3 p-4 sm:p-8 flex flex-col overflow-hidden
                ${
                  index === 0
                    ? "bg-gradient-to-br from-[#1a5a7a]/40 via-[#0f1e2e]/70 to-[#164555]/40 border-[#2a7f8f]/60 hover:border-[#58dada]/80 hover:shadow-xl hover:shadow-[#2a7f8f]/40"
                    : index === 1
                      ? "bg-gradient-to-br from-purple-900/40 via-[#0f1e2e]/70 to-pink-900/40 border-purple-500/50 hover:border-pink-400 hover:shadow-xl hover:shadow-purple-500/30"
                      : index === 2
                        ? "bg-gradient-to-br from-emerald-900/40 via-[#0f1e2e]/70 to-teal-900/40 border-emerald-500/50 hover:border-emerald-400 hover:shadow-xl hover:shadow-emerald-500/30"
                        : "bg-gradient-to-br from-amber-900/40 via-[#0f1e2e]/70 to-orange-900/40 border-amber-500/50 hover:border-amber-400 hover:shadow-xl hover:shadow-amber-500/30"
                } transition-all duration-200`}
                  >
                    {/* Top Gradient Accent */}
                    <div
                      className={`absolute top-0 left-0 right-0 h-2 rounded-t-3xl ${
                        index === 0
                          ? "bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400"
                          : index === 1
                            ? "bg-gradient-to-r from-purple-400 via-pink-500 to-purple-400"
                            : index === 2
                              ? "bg-gradient-to-r from-emerald-400 via-teal-500 to-emerald-400"
                              : "bg-gradient-to-r from-amber-400 via-orange-500 to-amber-400"
                      }`}
                    ></div>

                    {/* Icon Section */}
                    <div className="relative flex-1 flex flex-col items-center justify-center mb-3 sm:mb-6">
                      {/* Icon Container */}
                      <div className="relative mb-3 sm:mb-6">
                        <div
                          className={`relative w-16 h-16 sm:w-24 sm:h-24 rounded-2xl flex items-center justify-center backdrop-blur-md border-3 ${
                            index === 0
                              ? "bg-gradient-to-br from-cyan-500/30 to-blue-500/20 border-cyan-400/70 hover:border-cyan-300"
                              : index === 1
                                ? "bg-gradient-to-br from-purple-500/30 to-pink-500/20 border-purple-400/70 hover:border-pink-300"
                                : index === 2
                                  ? "bg-gradient-to-br from-emerald-500/30 to-teal-500/20 border-emerald-400/70 hover:border-emerald-300"
                                  : "bg-gradient-to-br from-amber-500/30 to-orange-500/20 border-amber-400/70 hover:border-amber-300"
                          } transition-all duration-200 shadow-2xl`}
                        >
                          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/10 rounded-2xl"></div>
                          <feature.icon
                            className={`w-8 h-8 sm:w-14 sm:h-14 drop-shadow-2xl relative z-10 ${
                              index === 0
                                ? "text-cyan-300"
                                : index === 1
                                  ? "text-purple-300"
                                  : index === 2
                                    ? "text-emerald-300"
                                    : "text-amber-300"
                            }`}
                          />
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="text-base sm:text-2xl font-black text-white hover:text-lime-200 transition-colors duration-200 mb-1 sm:mb-3 text-center tracking-wide">
                        {feature.name}
                      </h3>

                      {/* Description */}
                      <p className="text-xs sm:text-base text-slate-300/90 font-medium leading-relaxed text-center mb-3 sm:mb-6 hover:text-slate-200 transition-colors duration-200 px-2 sm:px-4">
                        {feature.description}
                      </p>
                    </div>

                    {/* Badge */}
                    <div className="relative z-10">
                      <Badge
                        className={`text-xs sm:text-base px-3 sm:px-6 py-1.5 sm:py-2.5 rounded-full border-0 font-bold shadow-xl mx-auto ${
                          feature.badge === "جدید"
                            ? "bg-gradient-to-r from-emerald-600 to-emerald-500 text-white"
                            : feature.badge === "پرکاربرد"
                              ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white"
                              : feature.badge === "رایگان"
                                ? "bg-gradient-to-r from-teal-600 to-teal-500 text-white"
                                : feature.badge === "مهم"
                                  ? "bg-gradient-to-r from-rose-600 to-rose-500 text-white"
                                  : "bg-gradient-to-r from-cyan-600 to-cyan-500 text-white"
                        } transition-all duration-200 backdrop-blur-sm`}
                      >
                        {feature.badge}
                      </Badge>
                    </div>

                    {/* Bottom Indicators */}
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center items-center gap-4 opacity-0 hover:opacity-100 transition-opacity duration-200">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            index === 0
                              ? "bg-cyan-400"
                              : index === 1
                                ? "bg-purple-400"
                                : index === 2
                                  ? "bg-emerald-400"
                                  : "bg-amber-400"
                          }`}
                        ></div>
                        <span className="text-sm text-slate-400 font-medium">
                          دسترسی سریع
                        </span>
                      </div>
                      <div className="text-xl">→</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Decorative Separator Line */}
            <div className="relative py-12">
              <div className="relative h-px overflow-visible mx-12">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#58dada]/80 to-transparent rounded-full"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#58dada]/30 to-transparent blur-md"></div>
              </div>
            </div>

            {/* 8 Feature Boxes */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {homeFeatures.slice(4).map((feature, index) => (
                <div
                  key={index + 4}
                  onClick={() => handleFeatureClick(feature.action)}
                  className="group relative cursor-pointer h-full"
                >
                  {/* Main Container */}
                  <div
                    className={`relative h-full backdrop-blur-xl rounded-2xl border-2 p-5 flex flex-col overflow-hidden
                ${
                  index % 4 === 0
                    ? "bg-gradient-to-br from-cyan-900/30 via-slate-900/50 to-blue-900/30 border-cyan-500/40 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20"
                    : index % 4 === 1
                      ? "bg-gradient-to-br from-pink-900/30 via-slate-900/50 to-rose-900/30 border-pink-500/40 hover:border-pink-400 hover:shadow-lg hover:shadow-pink-500/20"
                      : index % 4 === 2
                        ? "bg-gradient-to-br from-emerald-900/30 via-slate-900/50 to-teal-900/30 border-emerald-500/40 hover:border-emerald-400 hover:shadow-lg hover:shadow-emerald-500/20"
                        : "bg-gradient-to-br from-amber-900/30 via-slate-900/50 to-orange-900/30 border-amber-500/40 hover:border-amber-400 hover:shadow-lg hover:shadow-amber-500/20"
                } transition-all duration-200`}
                  >
                    {/* Top Gradient Accent */}
                    <div
                      className={`absolute top-0 left-0 right-0 h-1 rounded-t-2xl ${
                        index % 4 === 0
                          ? "bg-gradient-to-r from-cyan-400 to-blue-500"
                          : index % 4 === 1
                            ? "bg-gradient-to-r from-pink-400 to-rose-500"
                            : index % 4 === 2
                              ? "bg-gradient-to-r from-emerald-400 to-teal-500"
                              : "bg-gradient-to-r from-amber-400 to-orange-500"
                      }`}
                    ></div>

                    {/* Icon Container */}
                    <div className="relative mb-4 flex items-center gap-4">
                      <div className="relative">
                        <div
                          className={`relative w-12 h-12 rounded-xl flex items-center justify-center backdrop-blur-sm border ${
                            index % 4 === 0
                              ? "bg-gradient-to-br from-cyan-500/20 to-blue-500/10 border-cyan-400/50 hover:border-cyan-300"
                              : index % 4 === 1
                                ? "bg-gradient-to-br from-pink-500/20 to-rose-500/10 border-pink-400/50 hover:border-pink-300"
                                : index % 4 === 2
                                  ? "bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border-emerald-400/50 hover:border-emerald-300"
                                  : "bg-gradient-to-br from-amber-500/20 to-orange-500/10 border-amber-400/50 hover:border-amber-300"
                          } transition-all duration-200`}
                        >
                          <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/5 rounded-xl"></div>
                          <feature.icon
                            className={`w-6 h-6 drop-shadow-lg relative z-10 ${
                              index % 4 === 0
                                ? "text-cyan-300"
                                : index % 4 === 1
                                  ? "text-pink-300"
                                  : index % 4 === 2
                                    ? "text-emerald-300"
                                    : "text-amber-300"
                            }`}
                          />
                        </div>
                      </div>

                      {/* Badge */}
                      <div className="flex-1">
                        <Badge
                          className={`text-xs px-3 py-1 rounded-full border-0 font-bold shadow-md ${
                            feature.badge === "AI"
                              ? "bg-gradient-to-r from-cyan-600/90 to-cyan-500/90 text-white"
                              : feature.badge === "گواهی"
                                ? "bg-gradient-to-r from-indigo-600/90 to-indigo-500/90 text-white"
                                : feature.badge === "🔴 زنده"
                                  ? "bg-gradient-to-r from-red-600/90 to-red-500/90 text-white animate-pulse"
                                  : feature.badge === "جایزه"
                                    ? "bg-gradient-to-r from-orange-600/90 to-orange-500/90 text-white"
                                    : feature.badge === "کسب‌وکار"
                                      ? "bg-gradient-to-r from-violet-600/90 to-violet-500/90 text-white"
                                      : "bg-gradient-to-r from-fuchsia-600/90 to-fuchsia-500/90 text-white"
                          }`}
                        >
                          {feature.badge}
                        </Badge>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="space-y-3 flex-1">
                      <h3 className="text-sm font-bold text-white hover:text-lime-200 transition-colors duration-200 leading-tight">
                        {feature.name}
                      </h3>
                      <p className="text-xs text-slate-300/90 font-medium leading-relaxed hover:text-slate-200 transition-colors duration-200 line-clamp-2">
                        {feature.description}
                      </p>
                    </div>

                    {/* Bottom Indicator */}
                    <div className="mt-4 pt-3 border-t border-slate-700/50 hover:border-slate-600/70 transition-colors duration-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <div
                            className={`w-2 h-2 rounded-full ${
                              index % 4 === 0
                                ? "bg-cyan-400"
                                : index % 4 === 1
                                  ? "bg-pink-400"
                                  : index % 4 === 2
                                    ? "bg-emerald-400"
                                    : "bg-amber-400"
                            }`}
                          ></div>
                          <span className="text-xs text-slate-400 hover:text-slate-300 transition-colors duration-200">
                            کلیک کنید
                          </span>
                        </div>
                        <div className="text-lg opacity-0 hover:opacity-100 transition-opacity duration-200">
                          →
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 space-y-16">
        {/* Header */}
        <div className="text-center space-y-8">
          <div className="relative inline-block">
            <div className="absolute -inset-8 bg-gradient-to-r from-rose-500/20 via-purple-500/20 to-fuchsia-500/20 rounded-full blur-3xl animate-pulse-slow opacity-30"></div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-rose-500/10 via-purple-500/10 to-fuchsia-500/10 rounded-full blur-xl"></div>
              <h2 className="relative text-5xl md:text-6xl font-black bg-gradient-to-r from-rose-300 via-purple-300 to-fuchsia-300 bg-clip-text text-transparent tracking-tight">
                ویدیو معرفی اپلیکیشن
              </h2>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-slate-600/50 to-transparent"></div>
            <p className="relative text-slate-300 text-xl font-medium bg-slate-900/50 px-6 inline-block">
              درباره آکادمی آیسیران
            </p>
          </div>

          <div className="flex justify-center gap-2">
            <div className="w-2 h-2 bg-gradient-to-r from-rose-400 to-rose-500 rounded-full animate-pulse shadow-lg shadow-rose-500/50"></div>
            <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-purple-500 rounded-full animate-pulse animation-delay-200 shadow-lg shadow-purple-500/50"></div>
            <div className="w-2 h-2 bg-gradient-to-r from-fuchsia-400 to-fuchsia-500 rounded-full animate-pulse animation-delay-400 shadow-lg shadow-fuchsia-500/50"></div>
          </div>
        </div>

        {/* Video Container */}
        <div className="max-w-4xl mx-auto px-4 w-full">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-rose-600 via-purple-600 to-fuchsia-600 rounded-2xl sm:rounded-3xl blur-xl sm:blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>

            <div className="relative bg-[#0f1e2e] rounded-2xl sm:rounded-3xl overflow-hidden">
              {/* Top Gradient Bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-rose-500 via-purple-500 to-fuchsia-500"></div>

              {/* Video Wrapper */}
              <div className="relative aspect-video bg-black overflow-hidden group w-full">
                {/* Thumbnail */}
                <div
                  className="absolute inset-0 z-20 bg-gradient-to-br from-slate-900 via-slate-800 to-black flex items-center justify-center transition-all duration-300 group-hover:opacity-0"
                  id="videoThumbnail"
                >
                  <div className="text-center space-y-6">
                    <div
                      className="w-24 h-24 mx-auto bg-gradient-to-br from-rose-500 via-purple-500 to-fuchsia-500 rounded-2xl flex items-center justify-center cursor-pointer hover:scale-125 transition-transform duration-300 shadow-2xl shadow-purple-500/50 border-4 border-white/10"
                      onClick={() => {
                        const video = document.getElementById("introVideo") as HTMLVideoElement;
                        const thumbnail =
                          document.getElementById("videoThumbnail");
                        video?.play();
                        thumbnail?.classList.add(
                          "opacity-0",
                          "pointer-events-none",
                        );
                      }}
                    >
                      <div className="text-5xl text-white ml-2">▶</div>
                    </div>
                    <p className="text-white text-lg font-bold">
                      برای پخش کلیک کنید
                    </p>
                    <div className="flex justify-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></div>
                      <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse animation-delay-200"></div>
                      <div className="w-2 h-2 rounded-full bg-fuchsia-500 animate-pulse animation-delay-400"></div>
                    </div>
                  </div>
                </div>

                {/* Video */}
                <video
                  id="introVideo"
                  className="w-full h-full object-cover cursor-pointer"
                  preload="metadata"
                  playsInline
                  onClick={() => {
                    const video = document.getElementById("introVideo") as HTMLVideoElement;
                    const thumbnail = document.getElementById("videoThumbnail");
                    if (video?.paused) {
                      video.play();
                      thumbnail?.classList.add(
                        "opacity-0",
                        "pointer-events-none",
                      );
                    } else {
                      video?.pause();
                    }
                  }}
                  onEnded={() => {
                    const thumbnail = document.getElementById("videoThumbnail");
                    thumbnail?.classList.remove(
                      "opacity-0",
                      "pointer-events-none",
                    );
                  }}
                >
                  <source
                    src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4#t=0,15"
                    type="video/mp4"
                  />
                  مرورگر شما از پخش ویدیو پشتیبانی نمی‌کند.
                </video>
              </div>

              {/* Bottom Gradient Bar */}
              <div className="h-1 bg-gradient-to-r from-rose-500 via-purple-500 to-fuchsia-500"></div>
            </div>
          </div>
        </div>


      </div>

      <div className="relative text-center space-y-8 p-10 bg-gradient-to-br from-cyan-500/30 via-blue-600/40 to-sky-500/30 backdrop-blur-xl rounded-3xl border-2 border-cyan-400/50 shadow-2xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 via-blue-500/20 to-sky-400/20 animate-gradient-shift"></div>
        <div className="absolute top-10 right-10 w-32 h-32 bg-cyan-400/20 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-10 left-10 w-40 h-40 bg-blue-400/20 rounded-full blur-2xl animate-pulse animation-delay-500"></div>

        <div className="relative z-10 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
            آماده شروع هستید؟
          </h2>
          <p className="text-xl md:text-2xl text-cyan-100 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            همین الان دوره مورد علاقه‌تان را انتخاب کنید
          </p>
        </div>
        <div className="relative z-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={() => setActiveTab("courses")}
            className="w-full sm:w-auto bg-gradient-to-r from-cyan-400 via-blue-500 to-sky-400 hover:from-cyan-300 hover:via-blue-400 hover:to-sky-300 text-white font-bold px-10 py-4 rounded-2xl text-lg transition-all duration-300 shadow-lg shadow-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/80 hover:scale-110"
          >
            <Rocket className="w-6 h-6 ml-3" />
            مشاهده دوره‌ها
          </Button>
          <Button
            onClick={() => handleFeatureClick("mentor")}
            className="w-full sm:w-auto bg-slate-700/70 hover:bg-slate-600/70 text-white font-semibold px-8 py-4 rounded-2xl border-2 border-slate-600/50 hover:border-cyan-400/70 transition-all duration-300 hover:scale-105 shadow-lg"
          >
            <Users className="w-5 h-5 ml-2" />
            مشاوره رایگان
          </Button>
        </div>
      </div>
    </div>
  );

  const renderCourseCategories = () => (
    <div className="space-y-4 pb-16">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-[#2a7f8f] via-[#2a7f8f] to-[#0a1a2a]"></div>

        <div className="absolute top-8 left-4 sm:left-8 w-32 h-16 sm:w-48 sm:h-24 bg-[#58dada]/15 rounded-full blur-2xl"></div>
        <div className="absolute top-4 right-4 sm:right-8 w-36 h-18 sm:w-56 sm:h-28 bg-[#58dada]/10 rounded-full blur-2xl"></div>

        <div className="absolute top-1/5 right-1/5 w-3 h-3 sm:w-5 sm:h-5 bg-[#58dada]/30 rounded-full blur-sm animate-pulse"></div>

        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `linear-gradient(to right, #58dada 1px, transparent 1px),
                          linear-gradient(to bottom, #58dada 1px, transparent 1px)`,
            backgroundSize: "70px 70px",
            animation: "grid-flow 30s linear infinite",
          }}
        ></div>
      </div>

      <div className="relative text-center space-y-3 pt-2">
        <div className="inline-block">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter mb-1">
            <span className="animate-gradient bg-gradient-to-r from-white via-sky-400 to-white bg-clip-text text-transparent bg-[length:200%_auto]">
              ICYRAN
            </span>
          </h1>
          <div className="h-0.5 w-16 mx-auto bg-gradient-to-r from-red-500 via-sky-400 to-white rounded-full"></div>
        </div>

        <h2 className="text-xl font-bold animate-color-change">
          آکادمی تخصصی فناوری
        </h2>

        <div className="max-w-xl mx-auto">
          <p className="text-sm text-white/95 font-light">
            <span className="font-bold text-sky-300">ICYRAN</span>
            <span className="animate-text-flow">
              {" "}
              - آموزش تخصصی برنامه‌نویسی و هوش مصنوعی
            </span>
          </p>
        </div>
      </div>

      <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto pt-2">
        {courseCategories.map((category, index) => {
          const colorSchemes = [
            {
              name: "برنامه‌نویسی",
              bg: "from-[#27ae60]/15 via-[#1a5d3a]/10 to-[#0a3a20]/5",
              border: "border-[#27ae60]/40",
              hoverBorder: "hover:border-[#2ecc71]/60",
              glow: "group-hover:shadow-[0_0_25px_#27ae60]/30",
              accent: "green",
              gradient: "from-[#27ae60] to-[#0a3a20]",
              text: "text-[#a3e4c0]",
              textLight: "text-[#7dcea0]/90",
              iconBg: "bg-[#27ae60]/20",
              badge: "#27ae60",
              glass: "#27ae60",
            },
            {
              name: "هوش مصنوعی",
              bg: "from-[#9b59b6]/20 via-[#8e44ad]/15 to-[#6c3483]/10",
              border: "border-[#9b59b6]/50",
              hoverBorder: "hover:border-[#8e44ad]/70",
              glow: "group-hover:shadow-[0_0_25px_#9b59b6]/35",
              accent: "purple",
              gradient: "from-[#9b59b6] to-[#8e44ad]",
              text: "text-[#e8daef]",
              textLight: "text-[#d2b4de]/90",
              iconBg: "bg-[#9b59b6]/25",
              badge: "#9b59b6",
              glass: "#9b59b6",
            },
            {
              name: "داده‌کاوی",
              bg: "from-[#e67e22]/15 via-[#d35400]/10 to-[#a04000]/5",
              border: "border-[#e67e22]/40",
              hoverBorder: "hover:border-[#d35400]/60",
              glow: "group-hover:shadow-[0_0_25px_#e67e22]/30",
              accent: "orange",
              gradient: "from-[#e67e22] to-[#d35400]",
              text: "text-[#fdebd0]",
              textLight: "text-[#fad7a0]/90",
              iconBg: "bg-[#e67e22]/20",
              badge: "#e67e22",
              glass: "#e67e22",
            },
            {
              name: "شبکه و امنیت",
              bg: "from-[#3498db]/15 via-[#2980b9]/10 to-[#1f618d]/5",
              border: "border-[#3498db]/40",
              hoverBorder: "hover:border-[#2980b9]/60",
              glow: "group-hover:shadow-[0_0_25px_#3498db]/30",
              accent: "blue",
              gradient: "from-[#3498db] to-[#2980b9]",
              text: "text-[#d6eaf8]",
              textLight: "text-[#aed6f1]/90",
              iconBg: "bg-[#3498db]/20",
              badge: "#3498db",
              glass: "#3498db",
            },
          ];

          const colors = colorSchemes[index % colorSchemes.length];

          return (
            <div
              key={category.id}
              onClick={() => handleCategoryClick(category)}
              className="group relative cursor-pointer"
            >
              {/* شیشه‌ای اصلی */}
              <div
                className={`relative bg-gradient-to-br ${colors.bg} backdrop-blur-xl border ${colors.border} rounded-lg p-4 ${colors.hoverBorder} transition-all duration-300 hover:translate-y-[-3px] overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/10 before:to-transparent before:opacity-30 before:rounded-lg`}
              >
                {/* لایه شیشه‌ای داخلی */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent backdrop-blur-sm rounded-lg"></div>

                {/* لبه درخشان */}
                <div className="absolute inset-0 border border-white/20 rounded-lg pointer-events-none"></div>

                {/* افکت نور گوشه‌ها */}
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-300 delay-200"></div>

                {/* نقاط نورانی */}
                <div
                  className="absolute top-2 left-2 w-1.5 h-1.5 bg-white/60 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 animate-pulse"
                  style={{ boxShadow: `0 0 8px ${colors.badge}` }}
                ></div>
                <div
                  className="absolute top-2 right-2 w-1.5 h-1.5 bg-white/60 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 animate-pulse delay-150"
                  style={{ boxShadow: `0 0 8px ${colors.badge}` }}
                ></div>

                {/* محتوای باکس */}
                <div className="relative flex items-start gap-3 z-10">
                  <div className="relative">
                    {/* آیکون شیشه‌ای */}
                    <div className="absolute -inset-3 bg-gradient-to-br from-white/20 to-white/5 rounded-lg blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                    <div
                      className={`relative w-12 h-12 ${colors.iconBg} backdrop-blur-md border ${colors.border} rounded-lg flex items-center justify-center shadow-lg group-hover:scale-105 transition-all duration-300`}
                      style={{
                        boxShadow: `inset 0 1px 2px rgba(255, 255, 255, 0.3), 0 4px 15px ${colors.badge}40`,
                      }}
                    >
                      <category.icon className="w-6 h-6 text-white drop-shadow-lg" />
                    </div>
                  </div>

                  <div className="flex-1 space-y-2">
                    <div>
                      <h3
                        className={`text-lg font-bold ${colors.text} drop-shadow-md group-hover:text-white transition-colors duration-300`}
                      >
                        {category.name}
                      </h3>
                    </div>

                    <p
                      className={`${colors.textLight} text-xs leading-relaxed drop-shadow-sm`}
                    >
                      {category.description}
                    </p>

                    <div className="flex items-center justify-between pt-2">
                      <span
                        className={`inline-flex items-center gap-1.5 ${colors.iconBg} backdrop-blur-sm ${colors.text} border ${colors.border} px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 group-hover:scale-105`}
                        style={{
                          boxShadow: `inset 0 1px 2px rgba(255, 255, 255, 0.2), 0 2px 8px ${colors.badge}30`,
                        }}
                      >
                        <span
                          className={`w-1 h-1 ${colors.textLight.replace("/90", "")} rounded-full animate-pulse drop-shadow-sm`}
                        ></span>
                        {category.courses.length} دوره
                      </span>

                      <div
                        className={`w-7 h-7 ${colors.iconBg} backdrop-blur-sm border ${colors.border} rounded-lg flex items-center justify-center group-hover:scale-105 transition-all duration-300`}
                        style={{
                          boxShadow: `inset 0 1px 2px rgba(255, 255, 255, 0.2), 0 3px 10px ${colors.badge}40`,
                        }}
                      >
                        <ArrowLeft
                          className={`w-3 h-3 ${colors.textLight} drop-shadow-sm group-hover:text-white group-hover:translate-x-0.5 transition-all duration-300`}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* خط نور پایین */}
                <div
                  className="absolute bottom-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-transparent to-transparent group-hover:via-white/50 transition-all duration-300"
                  style={{
                    background: `linear-gradient(to right, transparent, ${colors.badge}80, transparent)`,
                    opacity: 0,
                    filter: `blur(1px)`,
                  }}
                ></div>
              </div>

              {/* سایه شیشه‌ای بیرونی */}
              <div
                className="absolute -inset-2 opacity-0 group-hover:opacity-100 transition-all duration-300 -z-10"
                style={{
                  background: `radial-gradient(circle at center, ${colors.badge}25, transparent 70%)`,
                  filter: "blur(15px)",
                  borderRadius: "0.75rem",
                }}
              ></div>
            </div>
          );
        })}
      </div>

      <div className="relative text-center mt-6">
        <div className="inline-flex flex-col sm:flex-row items-center gap-2 sm:gap-4 bg-white/10 backdrop-blur-xl rounded-lg px-4 py-2.5 border border-white/20 shadow-lg">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 bg-[#27ae60] rounded-full animate-pulse shadow-[0_0_8px_#27ae60]"></div>
            <span className="text-[#a3e4c0] text-xs drop-shadow-sm">
              برنامه‌نویسی
            </span>
          </div>
          <div className="hidden sm:block w-px h-3 bg-gradient-to-b from-transparent via-white/40 to-transparent"></div>
          <div className="block sm:hidden w-8 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"></div>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 bg-[#9b59b6] rounded-full animate-pulse shadow-[0_0_8px_#9b59b6]"></div>
            <span className="text-[#e8daef] text-xs drop-shadow-sm">
              هوش مصنوعی
            </span>
          </div>
          <div className="hidden sm:block w-px h-3 bg-gradient-to-b from-transparent via-white/40 to-transparent"></div>
          <div className="block sm:hidden w-8 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"></div>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 bg-[#3498db] rounded-full animate-pulse shadow-[0_0_8px_#3498db]"></div>
            <span className="text-[#d6eaf8] text-xs drop-shadow-sm">
              ICYRAN
            </span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes grid-flow {
          0% {
            background-position: 0 0;
          }
          100% {
            background-position: 70px 70px;
          }
        }

        @keyframes gradient {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        .animate-gradient {
          animation: gradient 3s ease infinite;
        }

        @keyframes colorChange {
          0% {
            color: #ffffff;
            text-shadow: 0 0 8px rgba(255, 255, 255, 0.5);
          }
          33% {
            color: #87ceeb;
            text-shadow: 0 0 8px rgba(135, 206, 235, 0.5);
          }
          66% {
            color: #7fffd4;
            text-shadow: 0 0 8px rgba(127, 255, 212, 0.5);
          }
          100% {
            color: #ffffff;
            text-shadow: 0 0 8px rgba(255, 255, 255, 0.5);
          }
        }

        .animate-color-change {
          animation: colorChange 4s ease-in-out infinite;
        }

        @keyframes textFlow {
          0% {
            color: #ffffff;
          }
          50% {
            color: #87ceeb;
          }
          100% {
            color: #ffffff;
          }
        }

        .animate-text-flow {
          animation: textFlow 5s ease-in-out infinite;
        }

        /* Glass effect improvements */
        .glass-effect {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }
      `}</style>
    </div>
  );

  const renderCourseList = () => {
    if (!selectedCategory) return null;

    // تابع هندلر کلیک روی دوره
    const handleCourseClick = (course) => {
      // تعیین نام فایل بر اساس محتوای دوره
      const getFileName = (courseData) => {
        const title = courseData.title.toLowerCase();
        const description = courseData.description?.toLowerCase() || "";

        // چک کردن کلمات کلیدی
        if (
          title.includes("css") ||
          description.includes("css") ||
          title.includes("سی‌اس‌اس") ||
          description.includes("سی‌اس‌اس")
        ) {
          return "dorecss.html";
        } else if (
          title.includes("javascript") ||
          description.includes("javascript") ||
          title.includes("js") ||
          description.includes("js") ||
          title.includes("جاوااسکریپت") ||
          description.includes("جاوااسکریپت")
        ) {
          return "dorejs.html";
        } else if (
          title.includes("react") ||
          description.includes("react") ||
          title.includes("ری‌اکت") ||
          description.includes("ری‌اکت") ||
          title.includes("vue") ||
          description.includes("vue") ||
          title.includes("angular") ||
          description.includes("angular")
        ) {
          return "dre1.html"; // فریمورک‌های جاوااسکریپت
        } else if (
          title.includes("html") ||
          description.includes("html") ||
          title.includes("اچ‌تی‌ام‌ال") ||
          description.includes("اچ‌تی‌ام‌ال")
        ) {
          return "dre1.html"; // HTML
        } else if (
          title.includes("python") ||
          description.includes("python") ||
          title.includes("پایتون") ||
          description.includes("پایتون")
        ) {
          return "dre1.html"; // پایتون
        }
        // پیش‌فرض
        else {
          return "dre1.html";
        }
      };

      const fileName = getFileName(course);
      console.log(`هدایت به فایل: /${fileName} برای دوره: ${course.title}`);

      // هدایت به فایل در پوشه public
      window.location.href = `/${fileName}`;

      // یا اگر می‌خواهید در URL پارامتر هم بگذارید:
      // window.location.href = `/${fileName}?courseId=${course.id}&title=${encodeURIComponent(course.title)}`;
    };

    // تابع رندر دکمه برگشت
    const renderBackButton = (onClick, text) => {
      return (
        <button
          onClick={onClick}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 text-cyan-300 rounded-xl hover:from-cyan-500/30 hover:to-emerald-500/30 transition-all duration-300 border border-cyan-500/30 hover:border-cyan-400/50"
        >
          <span>←</span>
          <span>{text}</span>
        </button>
      );
    };

    return (
      <div className="space-y-8 pb-24 relative">
        {/* ============================================= */}
        {/* بک گراند لیست دوره‌ها - همان رنگ دوره‌ها */}
        {/* ============================================= */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-teal-950 to-slate-950"></div>
        </div>
        {/* ============================================= */}
        {/* بک گراند لیست دوره‌ها - پایان */}
        {/* ============================================= */}

        <div className="flex items-center justify-between">
          {renderBackButton(
            () => setSelectedCategory(null),
            "بازگشت به دسته‌بندی‌ها",
          )}
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-sky-300 bg-clip-text text-transparent">
            {selectedCategory.name}
          </h1>
          <div className="w-32"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {selectedCategory.courses.map((course: any) => (
            <div
              key={course.id}
              onClick={() => handleCourseClick(course)}
              className="group relative cursor-pointer"
            >
              <div className="relative bg-gradient-to-br from-slate-900/95 via-cyan-950/90 to-slate-900/95 backdrop-blur-sm border-2 border-cyan-500/30 rounded-3xl overflow-hidden hover:border-cyan-400/60 transition-all duration-300 hover:lg:scale-105 hover:shadow-lg hover:shadow-cyan-500/30">
                {/* نمایش آیکون قفل اگر دوره رمز دارد */}
                {course.password && course.password !== "" && (
                  <div className="absolute top-4 left-4 z-20">
                    <div className="w-10 h-10 bg-gradient-to-br from-yellow-500/90 to-amber-500/90 rounded-full flex items-center justify-center shadow-lg">
                      <div className="text-white">🔒</div>
                    </div>
                  </div>
                )}

                {/* گوشه‌های رنگی */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-cyan-400/20 to-transparent rounded-bl-full"></div>
                <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-emerald-400/20 to-transparent rounded-tr-full"></div>

                {/* بخش تصویر دوره */}
                <div className="relative h-48 bg-gradient-to-br from-cyan-900/50 via-slate-900/80 to-emerald-900/50 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.15),transparent_70%)]"></div>
                  {course.thumbnail ? (
                    <img
                      src={course.thumbnail || "/placeholder.svg"}
                      alt={course.title}
                      className="w-32 h-32 object-contain relative z-10 hover:lg:scale-110 transition-transform duration-300 drop-shadow-lg"
                      loading="lazy"
                    />
                  ) : (
                    <div className="relative z-10 text-white font-black text-5xl opacity-50">
                      {course.title.split(" ")[0]?.charAt(0) || "د"}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
                </div>

                {/* اطلاعات دوره */}
                <div className="p-6 space-y-4 relative z-10">
                  <div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors duration-300 mb-2 drop-shadow-lg">
                      {course.title}
                    </h3>
                    <p className="text-slate-300 text-sm line-clamp-2 leading-relaxed min-h-[3.5rem]">
                      {course.description ||
                        "توضیحاتی برای این دوره موجود نیست."}
                    </p>
                  </div>

                  {/* جزئیات دوره */}
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-cyan-200">
                      <svg
                        className="w-4 h-4 text-cyan-400 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span className="truncate">
                        {course.duration || "مدت نامشخص"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-emerald-200">
                      <svg
                        className="w-4 h-4 text-emerald-400 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-10a6 6 0 01-6 6m6-6a6 6 0 00-6-6m6 6H3m18 0a6 6 0 01-6 6m6-6a6 6 0 00-6-6m0 0v6"
                        />
                      </svg>
                      <span>
                        {course.students?.toLocaleString("fa-IR") || 0} دانشجو
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sky-200">
                      <svg
                        className="w-4 h-4 text-sky-400 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                        />
                      </svg>
                      <span>{course.level || "سطح نامشخص"}</span>
                    </div>
                  </div>

                  {/* قیمت و دکمه */}
                  <div className="flex items-center justify-between pt-4 border-t border-cyan-500/20">
                    <div
                      className={
                        course.price === "رایگان"
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/50 px-3 py-1 rounded-full text-sm"
                          : "bg-cyan-500/20 text-cyan-300 border border-cyan-400/50 px-3 py-1 rounded-full text-sm"
                      }
                    >
                      {course.price || "قیمت نامشخص"}
                    </div>
                    <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-full flex items-center justify-center group-hover:from-cyan-500/50 group-hover:to-emerald-500/50 group-hover:scale-110 transition-all duration-300 border border-cyan-400/30">
                      <svg
                        className="w-5 h-5 text-cyan-300 group-hover:text-white transition-colors duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* border hover */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-cyan-400/40 rounded-3xl transition-colors duration-300"></div>
              </div>
              {/* glow effect - hidden on mobile */}
              <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-emerald-500/10 to-cyan-500/10 rounded-3xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderCourseDetail = () => {
    if (!selectedCourse) return null;

    return (
      <div className="space-y-8 pb-24">
        <div className="flex items-center justify-between">
          {renderBackButton(
            () => setSelectedCourse(null),
            "بازگشت به لیست دوره‌ها",
          )}
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-sky-300 bg-clip-text text-transparent">
            {selectedCourse.title}
          </h1>
          <div className="w-32"></div>
        </div>

        <Card className="bg-slate-800/40 backdrop-blur-xl border-slate-700/50 overflow-hidden shadow-2xl">
          <div
            className={`h-48 bg-gradient-to-r ${selectedCategory?.color} relative flex items-end p-8`}
          >
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="relative z-10">
              <h1 className="text-4xl font-black text-white drop-shadow-lg mb-2">
                {selectedCourse.title}
              </h1>
              <p className="text-white/90 text-lg">
                {selectedCourse.description}
              </p>
            </div>
          </div>

          <CardContent className="p-8 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-white text-lg">
                  <User className="w-6 h-6 text-cyan-400" />
                  <span>
                    منتور:{" "}
                    <span className="font-semibold">
                      {selectedCourse.mentor}
                    </span>
                  </span>
                </div>
                <div className="flex items-center gap-3 text-white text-lg">
                  <Clock className="w-6 h-6 text-blue-400" />
                  <span>
                    مدت زمان:{" "}
                    <span className="font-semibold">
                      {selectedCourse.duration}
                    </span>
                  </span>
                </div>
                <div className="flex items-center gap-3 text-white text-lg">
                  <Users className="w-6 h-6 text-sky-400" />
                  <span>
                    دانشجو:{" "}
                    <span className="font-semibold">
                      {selectedCourse.students.toLocaleString()}
                    </span>
                  </span>
                </div>
                <div className="flex items-center gap-3 text-white text-lg">
                  <Trophy className="w-6 h-6 text-amber-400" />
                  <span>
                    سطح:{" "}
                    <span className="font-semibold">
                      {selectedCourse.level}
                    </span>
                  </span>
                </div>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-sky-500/20 rounded-2xl shadow-xl border border-cyan-400/30">
                <div className="text-3xl font-black text-white mb-4">
                  {selectedCourse.price === "رایگان" ? (
                    <Badge className="bg-emerald-500/30 text-emerald-300 text-xl px-4 py-2 rounded-full border border-emerald-400/50">
                      رایگان
                    </Badge>
                  ) : (
                    `${selectedCourse.price}`
                  )}
                </div>
                <Button
                  onClick={() => handleVideoClick(selectedCourse.videos[0], 0)}
                  className="w-full bg-gradient-to-r from-cyan-500 via-blue-500 to-sky-500 hover:from-cyan-400 hover:via-blue-400 hover:to-sky-400 text-white font-bold px-8 py-4 rounded-2xl text-lg transition-all duration-300 shadow-lg shadow-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/70 hover:scale-105"
                >
                  <Play className="w-6 h-6 ml-3" />
                  شروع دوره
                </Button>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white mb-5 flex items-center">
                <BookOpen className="w-7 h-7 ml-3 text-cyan-400" />
                لیست ویدیوها ({selectedCourse.videos.length} ویدیو)
              </h3>
              <div className="space-y-3">
                {selectedCourse.videos.map((video: any, index: number) => (
                  <div
                    key={video.id}
                    onClick={() => handleVideoClick(video, index)}
                    className="bg-slate-700/30 border border-slate-600/50 rounded-xl p-5 flex items-center justify-between hover:bg-slate-600/40 hover:border-cyan-400/50 transition-all duration-300 cursor-pointer group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="text-white font-medium text-lg group-hover:text-cyan-300 transition-colors">
                          {video.title}
                        </h4>
                        <div className="flex items-center gap-2 text-sm text-slate-400">
                          <Clock className="w-4 h-4" />
                          <span>{video.duration}</span>
                        </div>
                      </div>
                    </div>
                    <Play className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderVideoPlayer = () => {
    if (!currentVideo) return null;

    const hasNext = currentVideo.totalVideos
      ? currentVideo.videoIndex < currentVideo.totalVideos - 1
      : false;
    const hasPrevious = currentVideo.totalVideos
      ? currentVideo.videoIndex > 0
      : false;

    const handleNext = () => {
      if (hasNext && selectedCourse) {
        const nextVideo = selectedCourse.videos[currentVideo.videoIndex + 1];
        handleVideoClick(nextVideo, currentVideo.videoIndex + 1);
      }
    };

    const handlePrevious = () => {
      if (hasPrevious && selectedCourse) {
        const prevVideo = selectedCourse.videos[currentVideo.videoIndex - 1];
        handleVideoClick(prevVideo, currentVideo.videoIndex - 1);
      }
    };

    const handleCustomSrc = () => {
      if (customVideoSrc.trim()) {
        setCurrentVideo({
          ...currentVideo,
          src: customVideoSrc,
        });
        setCustomVideoSrc("");
      }
    };

    return (
      <div className="space-y-8 pb-24">
        <div className="flex items-center justify-between">
          {renderBackButton(() => setIsWatchingVideo(false), "بازگشت به دوره")}
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-sky-300 bg-clip-text text-transparent">
            پخش ویدیو
          </h1>
          <div className="w-32"></div>
        </div>

        <Card className="bg-gradient-to-br from-slate-900/95 via-cyan-950/90 to-slate-900/95 backdrop-blur-xl border-2 border-cyan-500/40 overflow-hidden shadow-2xl shadow-cyan-500/30 rounded-3xl relative">
          <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-cyan-400/20 via-emerald-400/10 to-transparent rounded-br-full"></div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-cyan-400/20 via-emerald-400/10 to-transparent rounded-bl-full"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-emerald-400/20 to-transparent rounded-tr-full"></div>
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-emerald-400/20 to-transparent rounded-tl-full"></div>

          <CardContent className="p-8 space-y-6 relative z-10">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-white drop-shadow-lg">
                {currentVideo.courseTitle || currentVideo.title}
              </h2>
              <div className="flex items-center gap-4 text-slate-300">
                {currentVideo.totalVideos && (
                  <Badge className="bg-gradient-to-r from-cyan-500/30 to-emerald-500/30 text-cyan-200 border-2 border-cyan-400/50 px-4 py-2 text-base">
                    ویدیو {currentVideo.videoIndex + 1} از{" "}
                    {currentVideo.totalVideos}
                  </Badge>
                )}
                {!currentVideo.courseTitle && (
                  <span className="font-medium text-lg">
                    {currentVideo.title}
                  </span>
                )}
                <span className="text-slate-400">
                  ({currentVideo.duration})
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 via-emerald-500/20 to-cyan-500/20 rounded-3xl blur-xl"></div>
              <div className="absolute -inset-2 bg-gradient-to-br from-cyan-500/30 via-emerald-500/30 to-cyan-500/30 rounded-2xl"></div>

              <div className="relative aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border-4 border-cyan-400/40">
                <video
                  key={currentVideo.src}
                  src={currentVideo.src}
                  controls
                  className="w-full h-full"
                />
              </div>

              <div className="absolute -top-2 -left-2 w-4 h-4 border-t-4 border-l-4 border-cyan-400 rounded-tl-lg"></div>
              <div className="absolute -top-2 -right-2 w-4 h-4 border-t-4 border-r-4 border-cyan-400 rounded-tr-lg"></div>
              <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-4 border-l-4 border-emerald-400 rounded-bl-lg"></div>
              <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-4 border-r-4 border-emerald-400 rounded-br-lg"></div>
            </div>

            <div className="bg-slate-700/30 border border-slate-600/50 rounded-xl p-4">
              <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                <Code className="w-5 h-5 text-cyan-400" />
                تغییر آدرس ویدیو (SRC)
              </h3>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={customVideoSrc}
                  onChange={(e) => setCustomVideoSrc(e.target.value)}
                  placeholder="آدرس ویدیو را وارد کنید..."
                  className="flex-1 bg-slate-800/50 border border-slate-600/50 rounded-xl px-4 py-3 text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-400/50 transition-colors"
                />
                <Button
                  onClick={handleCustomSrc}
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-semibold px-6 rounded-xl transition-all duration-300 hover:scale-105"
                >
                  اعمال
                </Button>
              </div>
              <p className="text-slate-400 text-xs mt-2">
                آدرس فعلی:{" "}
                <span className="text-cyan-400">{currentVideo.src}</span>
              </p>
            </div>

            <div className="flex items-center justify-between gap-4">
              <Button
                onClick={handlePrevious}
                disabled={!hasPrevious}
                className={`flex-1 ${
                  hasPrevious
                    ? "bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-white border-2 border-cyan-400/50"
                    : "bg-slate-700/30 text-slate-500 cursor-not-allowed border-2 border-slate-600/30"
                } font-semibold px-6 py-4 rounded-xl transition-all duration-300 hover:scale-105 disabled:hover:scale-100 shadow-lg`}
              >
                <ChevronRight className="w-5 h-5 ml-2" />
                ویدیو قبلی
              </Button>
              <Button
                onClick={handleNext}
                disabled={!hasNext}
                className={`flex-1 ${
                  hasNext
                    ? "bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-white border-2 border-emerald-400/50"
                    : "bg-slate-700/30 text-slate-500 cursor-not-allowed border-2 border-slate-600/30"
                } font-semibold px-6 py-4 rounded-xl transition-all duration-300 hover:scale-105 disabled:hover:scale-100 shadow-lg`}
              >
                ویدیو بعدی
                <ChevronLeft className="w-5 h-5 mr-2" />
              </Button>
            </div>

            {currentVideo.mentor && (
              <div className="bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-sky-500/10 rounded-xl p-4 border border-cyan-400/30">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {currentVideo.mentor.charAt(0)}
                  </div>
                  <div>
                    <div className="text-slate-400 text-sm">مدرس دوره</div>
                    <div className="text-white font-semibold">
                      {currentVideo.mentor}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  };


 const renderFeatureContent = () => {
    const feature = homeFeatures.find((f) => f.action === activeFeature);
    if (!feature) return null;

    const featureTitle = feature.name;

    switch (activeFeature) {
      case "mentor":
        return (
          <div className="space-y-8 pb-24 px-4 relative">
            {/* Background effect for mentor section - same as home */}
            <div className="hidden lg:block fixed inset-0 overflow-hidden pointer-events-none">
              {/* Base matte oil blue background */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#0f1e2e] via-[#1a3a4a] to-[#0a1820]"></div>
              {/* Subtle radial glow - top right - oil blue tint */}
              <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-[#2a7f8f]/15 rounded-full blur-[80px]"></div>
              {/* Subtle radial glow - bottom left */}
              <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] bg-[#1f5a6a]/12 rounded-full blur-[60px]"></div>
              {/* Very subtle center glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#164555]/15 rounded-full blur-[100px]"></div>
              {/* Code pattern overlay with programming symbols */}
              <div className="hidden lg:block absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_1px_1px,_#58dada_0.5px,_transparent_0.5px)] bg-[size:40px_40px]"></div>
            </div>
            <div className="flex items-center justify-between max-w-7xl mx-auto relative z-10">
              {renderBackButton(() => setActiveFeature(null), "بازگشت به خانه")}
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-sky-400 bg-clip-text text-transparent">
                {featureTitle}
              </h1>
              <div className="w-24 sm:w-32"></div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 max-w-7xl mx-auto relative z-10">
              {[
                {
                  name: "امیر سعیدی",
                  specialty: "برنامه‌نویسی وب",
                  experience: "8 سال",
                  students: 2800,
                  rating: 4.9,
                  available: true,
                  phone: "0912788222",
                  color: "premium",
                },
                {
                  name: "میلاد فتحی",
                  specialty: "برنامه‌نویسی وب",
                  experience: "7 سال",
                  students: 2400,
                  rating: 4.8,
                  available: true,
                  phone: "0912788222",
                  color: "cyan",
                },
                {
                  name: "نگار حسینی",
                  specialty: "هوش مصنوعی",
                  experience: "6 سال",
                  students: 1900,
                  rating: 4.9,
                  available: true,
                  phone: "0912788222",
                  color: "emerald",
                },
                {
                  name: "یگانه صالحی",
                  specialty: "هوش مصنوعی",
                  experience: "5 سال",
                  students: 1600,
                  rating: 4.7,
                  available: true,
                  phone: "0912788222",
                  color: "orange",
                },
                {
                  name: " ",
                  specialty: "Backend Development",
                  experience: " ",
                  students: 2800,
                  rating: 5.0,
                  available: false,
                  color: "gray",
                },
                {
                  name: " ",
                  specialty: "Mobile Development",
                  experience: "",
                  students: 2200,
                  rating: 4.9,
                  available: false,
                  color: "gray",
                },
              ].map((mentor, index) => {
                const colorConfigs = {
                  premium: {
                    bg: "bg-gradient-to-br from-indigo-950 via-purple-950 to-pink-950",
                    border: "border-pink-500/40 hover:border-pink-500/70",
                    shadow: "hover:shadow-pink-500/25",
                    title: "text-pink-50",
                    subtitle: "text-pink-200",
                    text: "text-pink-100",
                    icon: {
                      trophy: "text-yellow-300",
                      users: "text-pink-300",
                      award: "text-orange-300",
                    },
                    button: "bg-gradient-to-r from-amber-500 via-orange-500 to-pink-500 hover:from-amber-400 hover:via-orange-400 hover:to-pink-400 shadow-lg hover:shadow-pink-500/40",
                    badge: "from-pink-500 to-rose-500",
                  },
                  cyan: {
                    bg: "bg-gradient-to-br from-cyan-950 via-slate-900 to-blue-950",
                    border: "border-cyan-500/40 hover:border-cyan-500/70",
                    shadow: "hover:shadow-cyan-500/25",
                    title: "text-cyan-50",
                    subtitle: "text-cyan-300",
                    text: "text-cyan-100",
                    icon: {
                      trophy: "text-cyan-400",
                      users: "text-cyan-300",
                      award: "text-cyan-400",
                    },
                    button: "bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 shadow-lg hover:shadow-cyan-500/40",
                    badge: "from-cyan-500 to-blue-500",
                  },
                  emerald: {
                    bg: "bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950",
                    border: "border-emerald-500/40 hover:border-emerald-500/70",
                    shadow: "hover:shadow-emerald-500/25",
                    title: "text-emerald-50",
                    subtitle: "text-emerald-300",
                    text: "text-emerald-100",
                    icon: {
                      trophy: "text-emerald-400",
                      users: "text-emerald-300",
                      award: "text-emerald-400",
                    },
                    button: "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-lg hover:shadow-emerald-500/40",
                    badge: "from-emerald-500 to-teal-500",
                  },
                  orange: {
                    bg: "bg-gradient-to-br from-orange-950 via-slate-900 to-amber-950",
                    border: "border-orange-500/40 hover:border-orange-500/70",
                    shadow: "hover:shadow-orange-500/25",
                    title: "text-orange-50",
                    subtitle: "text-orange-300",
                    text: "text-orange-100",
                    icon: {
                      trophy: "text-orange-400",
                      users: "text-orange-300",
                      award: "text-orange-400",
                    },
                    button: "bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 shadow-lg hover:shadow-orange-500/40",
                    badge: "from-orange-500 to-amber-500",
                  },
                  gray: {
                    bg: "bg-slate-800/40",
                    border: "border-slate-700/50",
                    shadow: "hover:shadow-slate-500/10",
                    title: "text-slate-300",
                    subtitle: "text-slate-400",
                    text: "text-slate-400",
                    icon: {
                      trophy: "text-slate-500",
                      users: "text-slate-500",
                      award: "text-slate-500",
                    },
                    button: "bg-slate-600/40 cursor-not-allowed text-slate-500",
                    badge: "from-slate-600 to-slate-700",
                  },
                };

                const config = colorConfigs[mentor.color] || colorConfigs.cyan;
                
                return (
                  <Card
                    key={index}
                    className={`${config.bg} backdrop-blur-xl border ${config.border} shadow-2xl ${config.shadow} transition-all duration-300 hover:scale-105 overflow-hidden`}
                  >
                    <CardContent className="p-5 sm:p-6 space-y-4">
                      <div className="flex items-start justify-between">
                        <div className={`w-16 h-16 rounded-full overflow-hidden bg-gradient-to-r ${config.badge} ring-2 ring-white/10 shadow-xl`}>
                          {mentor.name.trim() ? (
                            <img 
                              src="https://uploadkon.ir/uploads/69f316_26ChatGPT-Image-Dec-9-2025-05-23-27-PM.png" 
                              alt={mentor.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-white font-bold text-2xl bg-gradient-to-br from-slate-600 to-slate-700">
                              {mentor.name.charAt(0)}
                            </div>
                          )}
                        </div>
                        <Badge
                          className={`text-white border-0 shadow-lg font-semibold ${
                            mentor.available
                              ? `bg-gradient-to-r ${config.badge}`
                              : "bg-slate-600/40 text-slate-300"
                          }`}
                        >
                          {mentor.available ? "آنلاین" : "آفلاین"}
                        </Badge>
                      </div>
                      <div>
                        <h3 className={`text-lg sm:text-xl font-bold mb-1 ${config.title}`}>
                          {mentor.name}
                        </h3>
                        <p className={`text-sm sm:text-base font-medium ${config.subtitle}`}>
                          {mentor.specialty}
                        </p>
                      </div>
                      <div className={`space-y-2 text-xs sm:text-sm ${config.text}`}>
                        <div className="flex items-center gap-2">
                          <Trophy className={`w-4 h-4 flex-shrink-0 ${config.icon.trophy}`} />
                          <span>{mentor.experience} تجربه</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className={`w-4 h-4 flex-shrink-0 ${config.icon.users}`} />
                          <span>{mentor.students.toLocaleString()} دانشجو</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Award className={`w-4 h-4 flex-shrink-0 ${config.icon.award}`} />
                          <span>امتیاز: {mentor.rating}/5</span>
                        </div>
                      </div>
                      <a
                        href={`tel:${mentor.phone || "0912788222"}`}
                        className={`w-full block py-2.5 sm:py-3 rounded-lg transition-all duration-200 text-center text-sm sm:text-base font-semibold text-white no-underline ${
                          mentor.available ? config.button : "bg-slate-600/40 cursor-not-allowed text-slate-400"
                        }`}
                      >
                        {mentor.available ? "شروع تماس" : "غیرفعال"}
                      </a>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        );

    
        
      case "financial":
        // Redirect to km.php
        if (typeof window !== "undefined") {
          window.location.href = "/km.php";
        }
        return (
          <div className="space-y-8 pb-24">
            <div className="flex items-center justify-between">
              {renderBackButton(() => setActiveFeature(null), "بازگشت به خانه")}
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-sky-300 bg-clip-text text-transparent">
                در حال انتقال به بخش مالی...
              </h1>
              <div className="w-32"></div>
            </div>
            <Card className="bg-slate-800/40 backdrop-blur-xl border-slate-700/50">
              <CardContent className="p-12 text-center">
                <div className="animate-spin w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full mx-auto mb-4"></div>
                <p className="text-slate-300 text-lg">
                  در حال انتقال به صفحه بخش مالی...
                </p>
              </CardContent>
            </Card>
          </div>
        );
case "shuttle":
  return (
    <div className="space-y-8 pb-24 px-4">
      <div className="flex items-center justify-between max-w-6xl mx-auto">
        {renderBackButton(() => setActiveFeature(null), "بازگشت به خانه")}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
          {featureTitle}
        </h1>
        <div className="w-24 sm:w-32"></div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4 md:gap-6 max-w-6xl mx-auto">
        {/* Web Section - Green Theme */}
        <Card className="bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950 backdrop-blur-sm border border-emerald-500/40 shadow-lg shadow-emerald-500/10 hover:lg:shadow-emerald-500/20 transition-all duration-300 overflow-hidden">
          <CardContent className="p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-4 pb-2 border-b border-emerald-500/30">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-xl shadow-emerald-500/50">
                <Code className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-emerald-50">دوره وب</h2>
                <p className="text-sm sm:text-base text-emerald-200 font-medium">3 روز رایگان</p>
              </div>
            </div>

            <div className="space-y-3">
              {[
                {
                  title: "روز اول: مقدمات HTML و CSS",
                  duration: "45 دقیقه",
                  src: "https://example.com/shuttle-web-day1.mp4",
                },
                {
                  title: "روز دوم: JavaScript پایه",
                  duration: "50 دقیقه",
                  src: "https://example.com/shuttle-web-day2.mp4",
                },
                {
                  title: "روز سوم: پروژه عملی",
                  duration: "60 دقیقه",
                  src: "https://example.com/shuttle-web-day3.mp4",
                },
              ].map((video, index) => (
                <div
                  key={index}
                  onClick={() => {
                    setCurrentVideo({
                      title: video.title,
                      src: video.src,
                      duration: video.duration,
                      courseTitle: "شاتل آیسیران - دوره وب",
                      mentor: "تیم آیسیران",
                      videoIndex: index,
                      totalVideos: 3,
                    });
                    setIsWatchingVideo(true);
                  }}
                  className="bg-emerald-600/10 border border-emerald-500/30 hover:border-emerald-500/60 rounded-xl p-4 sm:p-5 hover:bg-emerald-600/20 transition-colors duration-200 cursor-pointer group active:bg-emerald-600/30"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-emerald-500/30 to-teal-500/30 rounded-xl flex items-center justify-center flex-shrink-0 border border-emerald-500/50 group-hover:border-emerald-500/80">
                      <Play className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-300 fill-emerald-300" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-emerald-50 font-semibold text-sm sm:text-base mb-2 leading-snug">
                        {video.title}
                      </h3>
                      <div className="flex items-center gap-2 text-xs sm:text-sm text-emerald-300">
                        <Clock className="w-4 h-4" />
                        <span className="font-medium">{video.duration}</span>
                      </div>
                    </div>
                    <ChevronLeft className="w-5 h-5 text-emerald-400 flex-shrink-0 group-hover:text-emerald-300" />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Button className="w-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 hover:from-emerald-500 hover:via-emerald-400 hover:to-teal-400 text-white font-bold py-3 sm:py-4 rounded-xl transition-all duration-200 shadow-xl shadow-emerald-500/30 text-sm sm:text-base">
                شروع دوره وب
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* AI Section - Orange Theme */}
        <Card className="bg-gradient-to-br from-orange-950 via-slate-900 to-amber-950 backdrop-blur-sm border border-orange-500/40 shadow-lg shadow-orange-500/10 hover:lg:shadow-orange-500/20 transition-all duration-300 overflow-hidden">
          <CardContent className="p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-4 pb-2 border-b border-orange-500/30">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-xl shadow-orange-500/50">
                <Brain className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-orange-50">
                  دوره هوش مصنوعی
                </h2>
                <p className="text-sm sm:text-base text-orange-200 font-medium">3 روز رایگان</p>
              </div>
            </div>

            <div className="space-y-3">
              {[
                {
                  title: "روز اول: مقدمات AI و Python",
                  duration: "45 دقیقه",
                  src: "https://example.com/shuttle-ai-day1.mp4",
                },
                {
                  title: "روز دوم: Machine Learning پایه",
                  duration: "55 دقیقه",
                  src: "https://example.com/shuttle-ai-day2.mp4",
                },
                {
                  title: "روز سوم: پروژه هوش مصنوعی",
                  duration: "65 دقیقه",
                  src: "https://example.com/shuttle-ai-day3.mp4",
                },
              ].map((video, index) => (
                <div
                  key={index}
                  onClick={() => {
                    setCurrentVideo({
                      title: video.title,
                      src: video.src,
                      duration: video.duration,
                      courseTitle: "شاتل آیسیران - دوره هوش مصنوعی",
                      mentor: "تیم آیسیران",
                      videoIndex: index,
                      totalVideos: 3,
                    });
                    setIsWatchingVideo(true);
                  }}
                  className="bg-orange-600/10 border border-orange-500/30 hover:border-orange-500/60 rounded-xl p-4 sm:p-5 hover:bg-orange-600/20 transition-colors duration-200 cursor-pointer group active:bg-orange-600/30"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-orange-500/30 to-amber-500/30 rounded-xl flex items-center justify-center flex-shrink-0 border border-orange-500/50 group-hover:border-orange-500/80">
                      <Play className="w-6 h-6 sm:w-7 sm:h-7 text-orange-300 fill-orange-300" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-orange-50 font-semibold text-sm sm:text-base mb-2 leading-snug">
                        {video.title}
                      </h3>
                      <div className="flex items-center gap-2 text-xs sm:text-sm text-orange-300">
                        <Clock className="w-4 h-4" />
                        <span className="font-medium">{video.duration}</span>
                      </div>
                    </div>
                    <ChevronLeft className="w-5 h-5 text-orange-400 flex-shrink-0 group-hover:text-orange-300" />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Button className="w-full bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 hover:from-orange-500 hover:via-orange-400 hover:to-amber-400 text-white font-bold py-3 sm:py-4 rounded-xl transition-all duration-200 shadow-xl shadow-orange-500/30 text-sm sm:text-base">
                شروع دوره هوش مصنوعی
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

case "prerequisites": {
  return (
    <div className="space-y-8 pb-24 relative px-4 md:px-8">
      {/* Background Effect */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-black" />
        <div className="absolute top-20 right-20 w-96 h-96 bg-slate-800/20 rounded-full blur-3xl" />
        <div className="absolute bottom-40 left-40 w-80 h-80 bg-slate-700/10 rounded-full blur-3xl" />
      </div>

      <div className="flex items-center justify-between relative z-10">
        {renderBackButton(() => setActiveFeature(null), "بازگشت به خانه")}
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
          Visual Studio Code
        </h1>
        <div className="w-24 md:w-32"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Main Card */}
        <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl border border-slate-700 shadow-2xl overflow-hidden backdrop-blur-xl">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-700/5 to-black/20 pointer-events-none" />
          
          <CardContent className="p-6 md:p-10 lg:p-12 space-y-12 relative z-10">
            {/* Header Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="relative order-2 md:order-1">
                <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto md:mx-0">
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-600 to-slate-800 rounded-3xl shadow-2xl" />
                  <div className="absolute inset-2 bg-gradient-to-br from-slate-700 to-slate-900 rounded-2xl flex items-center justify-center border border-slate-600/50">
                    <div className="text-5xl md:text-7xl font-bold text-slate-200">
                      VS
                    </div>
                  </div>
                </div>
              </div>

              <div className="order-1 md:order-2 space-y-6">
                <div className="space-y-3">
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                    Visual Studio Code
                  </h2>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 bg-slate-700/50 text-slate-200 text-xs md:text-sm px-3 md:px-4 py-1.5 md:py-2 rounded-full font-medium border border-slate-600">
                      ✨ راهنمای جامع
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-slate-700/50 text-slate-200 text-xs md:text-sm px-3 md:px-4 py-1.5 md:py-2 rounded-full font-medium border border-slate-600">
                      🎯 حرفه‌ای
                    </span>
                  </div>
                </div>

                <p className="text-sm md:text-base text-slate-300 leading-relaxed max-w-xl">
                  آموزش کامل و جامع نصب و راه‌اندازی ویرایشگر کد Visual Studio Code برای شروع به برنامه‌نویسی حرفه‌ای.
                </p>

                <div className="flex flex-wrap items-center gap-3 text-xs md:text-sm">
                  <span className="flex items-center gap-2 text-slate-300 bg-slate-700/40 px-3 py-2 rounded-full border border-slate-600 font-medium">
                    <div className="w-2 h-2 bg-slate-400 rounded-full" />
                    آخرین نسخه: v1.96
                  </span>
                  <span className="flex items-center gap-2 text-slate-300 bg-slate-700/40 px-3 py-2 rounded-full border border-slate-600 font-medium">
                    <span>↓</span>
                    دانلود رایگان
                  </span>
                  <span className="flex items-center gap-2 text-slate-300 bg-slate-700/40 px-3 py-2 rounded-full border border-slate-600 font-medium">
                    ⏱️ ۶۰ دقیقه آموزش
                  </span>
                </div>
              </div>
            </div>

            {/* Video Lessons Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
              {[
                {
                  title: "دانلود و نصب VS Code",
                  description: "آموزش نصب در ویندوز، مک و لینوکس",
                  duration: "۱۵ دقیقه",
                  src: "https://example.com/vscode-install-part1.mp4",
                  icon: "⬇️",
                  progress: 100,
                  gradientFrom: "from-blue-600",
                  gradientTo: "to-cyan-500",
                  cardFrom: "from-blue-500/20",
                  cardTo: "to-cyan-500/10",
                  borderColor: "border-blue-500/30",
                  iconBg: "bg-blue-600/40",
                  progressColor: "from-blue-500 to-cyan-400",
                },
                {
                  title: "تنظیمات و افزونه‌های ضروری",
                  description: "نصب افزونه‌های حرفه‌ای برای بهبود تجربه",
                  duration: "۲۰ دقیقه",
                  src: "https://example.com/vscode-install-part2.mp4",
                  icon: "⚙️",
                  progress: 60,
                  gradientFrom: "from-emerald-600",
                  gradientTo: "to-teal-500",
                  cardFrom: "from-emerald-500/20",
                  cardTo: "to-teal-500/10",
                  borderColor: "border-emerald-500/30",
                  iconBg: "bg-emerald-600/40",
                  progressColor: "from-emerald-500 to-teal-400",
                },
                {
                  title: "شروع کار حرفه‌ای و پیشرفته",
                  description: "راهنمای جامع برای کار بهتر و سریع‌تر",
                  duration: "۲۵ دقیقه",
                  src: "https://example.com/vscode-install-part3.mp4",
                  icon: "🚀",
                  progress: 0,
                  gradientFrom: "from-amber-600",
                  gradientTo: "to-orange-500",
                  cardFrom: "from-amber-500/20",
                  cardTo: "to-orange-500/10",
                  borderColor: "border-amber-500/30",
                  iconBg: "bg-amber-600/40",
                  progressColor: "from-amber-500 to-orange-400",
                },
              ].map((video, index) => (
                <div
                  key={index}
                  onClick={() => {
                    setCurrentVideo({
                      title: video.title,
                      src: video.src,
                      duration: video.duration,
                      courseTitle: "آموزش نصب VS Code",
                      mentor: "تیم آیسیران",
                      videoIndex: index,
                      totalVideos: 3,
                    });
                    setIsWatchingVideo(true);
                  }}
                  className="group relative hover:-translate-y-2 transition-all duration-300 cursor-pointer"
                >
                  <div className={`relative bg-gradient-to-br ${video.cardFrom} ${video.cardTo} backdrop-blur-sm ${video.borderColor} border rounded-2xl p-6 md:p-7 hover:shadow-xl hover:shadow-slate-900/50 transition-all duration-300 group-hover:scale-[1.02] h-full`}>
                    <div className="space-y-6 relative z-10">
                      {/* Icon and Number */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="relative flex-shrink-0">
                          <div className={`w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br ${video.gradientFrom} ${video.gradientTo} rounded-2xl flex items-center justify-center shadow-lg text-3xl md:text-4xl group-hover:scale-110 transition-transform duration-300 border border-slate-500`}>
                            {video.icon}
                          </div>
                        </div>
                        <div className="w-12 h-12 bg-slate-600/50 rounded-full flex items-center justify-center text-base font-bold text-slate-300 border border-slate-500">
                          {index + 1}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="space-y-2.5">
                        <h3 className="text-lg md:text-xl font-bold text-white leading-tight">
                          {video.title}
                        </h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                          {video.description}
                        </p>
                      </div>

                      {/* Footer */}
                      <div className="space-y-4 pt-5 border-t border-slate-600/50">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-slate-300 text-sm font-medium">
                            ⏱️ {video.duration}
                          </div>
                          <div className="text-xl group-hover:translate-x-1 transition-transform text-slate-300">
                            ▶️
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs text-slate-400 font-medium">
                            <span>🎯 پیشرفت</span>
                            <span className="text-slate-200 font-bold">
                              {video.progress}%
                            </span>
                          </div>
                          <div className="h-2.5 bg-slate-600/50 rounded-full overflow-hidden border border-slate-600">
                            <div
                              className={`h-full bg-gradient-to-r ${video.progressColor} rounded-full transition-all duration-500`}
                              style={{ width: `${video.progress}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="relative pt-4">
              <button
                onClick={() => {
                  if (videoLessons.length > 0) {
                    setCurrentVideo({
                      title: videoLessons[0].title,
                      src: videoLessons[0].src,
                      duration: videoLessons[0].duration,
                      courseTitle: "آموزش نصب VS Code",
                      mentor: "تیم آیسیران",
                      videoIndex: 0,
                      totalVideos: videoLessons.length,
                    });
                    setIsWatchingVideo(true);
                  }
                }}
                className="w-full bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-500 hover:to-slate-600 text-white font-bold py-5 md:py-7 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-slate-900/50 text-base md:text-lg lg:text-xl border border-slate-500"
              >
                <span className="flex items-center justify-center gap-2 md:gap-3">
                  <span className="text-2xl md:text-3xl">🚀</span>
                  <span className="font-bold">شروع آموزش VS Code</span>
                  <span>→</span>
                </span>
              </button>
            </div>
          </CardContent>
        </div>
      </div>
    </div>
  );
}




      case "chatbot":
        return (
          <div className="space-y-8 pb-24">
            <div className="flex items-center justify-between">
              {renderBackButton(() => setActiveFeature(null), "بازگشت به خانه")}
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-sky-300 bg-clip-text text-transparent">
                {featureTitle}
              </h1>
              <div className="w-32"></div>
            </div>

            <Card className="bg-slate-800/40 backdrop-blur-xl border-slate-700/50 shadow-2xl hover:shadow-cyan-500/10 transition-all duration-300">
              <CardContent className="p-6 space-y-6">
                <div className="relative">
                  {/* هدر چت‌بات */}
                  <div className="absolute -top-3 left-6 bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
                    🤖 دستیار هوشمند ICYRAN
                  </div>
                  
                  <div className="h-96 bg-gradient-to-b from-slate-900/80 to-slate-800/80 rounded-2xl p-6 overflow-y-auto space-y-4 border border-slate-700/50 scrollbar-thin scrollbar-thumb-cyan-500/20 scrollbar-track-slate-700/50">
                    {[
                      {
                        type: "bot",
                        message: "سلام! 🌟 به ICYRAN AI خوش اومدی! من اینجام تا هر سوالی داری جواب بدم. درباره برنامه‌نویسی، هوش مصنوعی، یا هر موضوع دیگه‌ای بپرس!",
                      },
                      {
                        type: "user",
                        message: "می‌خوام یاد بگیرم برنامه‌نویس�� وب",
                      },
                      {
                        type: "bot",
                        message: "عالیه! 🚀 برنامه‌نویسی وب یه دنی��ی جذابه. بذار کمکت کنم:\n\n1️⃣ با HTML و CSS شروع کن (ساختار و استایل)\n2️⃣ بعد JavaScript رو یاد بگیر (تعامل)\n3️⃣ یه فریمورک مثل React یا Vue انتخاب کن\n\nاز کدوم بخش می‌خوای شروع کنیم؟",
                      },
                      {
                        type: "user",
                        message: "React رو چطور یاد بگیرم؟",
                      },
                      {
                        type: "bot",
                        message: "React ع��لیه! 🎯 مسیر پیشنهادی من:\n\n• اول JavaScript ES6+ رو کامل مسلط شو\n• بعد برو سراغ مفاهیم پایه React (JSX, Components, Props, State)\n• بعدش Hooks رو یاد بگیر (useState, useEffect)\n• در نهایت برو سراغ پروژه عملی\n\nدوست داری یه پروژه کوچیک باهم شروع کنیم؟ 😊",
                      },
                    ].map((msg, index) => (
                      <div
                        key={index}
                        className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"} animate-in slide-in-from-bottom-2 duration-300`}
                      >
                        {msg.type === "bot" && (
                          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center text-white text-xs font-bold ml-2 shadow-lg">
                            AI
                          </div>
                        )}
                        <div
                          className={`max-w-md p-4 rounded-2xl shadow-lg ${
                            msg.type === "user"
                              ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-br-none"
                              : "bg-gradient-to-r from-slate-700/90 to-slate-600/90 text-slate-200 border border-slate-600/50 rounded-bl-none"
                          }`}
                        >
                          <p className="whitespace-pre-line leading-relaxed">
                            {msg.message}
                          </p>
                          <div className={`text-xs mt-1 ${msg.type === "user" ? "text-cyan-200" : "text-slate-400"}`}>
                            {new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })}
                          </div>
                        </div>
                        {msg.type === "user" && (
                          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold mr-2 shadow-lg">
                            شما
                          </div>
                        )}
                      </div>
                    ))}
                    
                    {/* تایپینگ ایندیکیتور */}
                    <div className="flex justify-start">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center text-white text-xs font-bold ml-2 shadow-lg">
                        AI
                      </div>
                      <div className="bg-gradient-to-r from-slate-700/90 to-slate-600/90 text-slate-200 p-4 rounded-2xl rounded-bl-none border border-slate-600/50">
                        <div className="flex gap-1">
                          <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                          <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                          <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 items-center">
                  {/* پیشنهادات سریع */}
                  <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-cyan-500/20">
                    {[
                      "📚 دوره‌ها",
                      "💻 پروژه عملی",
                      "🤔 سوال",
                      "🎯 مسیر یادگیری",
                      "🔧 رفع باگ",
                    ].map((suggestion, i) => (
                      <button
                        key={i}
                        className="bg-slate-700/50 hover:bg-slate-600/50 border border-slate-600/50 hover:border-cyan-400/50 text-slate-300 hover:text-white px-3 py-1.5 rounded-full text-sm whitespace-nowrap transition-all duration-300"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      placeholder="هر سوالی داری بپرس... 😊"
                      className="w-full bg-gradient-to-r from-slate-900/50 to-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-4 text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-500/20 transition-all pr-12"
                    />
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400">
                      ✨
                    </div>
                  </div>
                  <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25 group">
                    <span className="flex items-center gap-2">
                      ارسال
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </span>
                  </Button>
                </div>

                {/* فوتر چت‌بات */}
                <div className="text-center text-xs text-slate-400">
                  🤖 قدرت گرفته از هوش مصنوعی ICYRAN • پاسخگویی ۲۴/۷
                </div>
              </CardContent>
            </Card>
          </div>
        );

        case "final-exam":
        return (
          <div className="space-y-8 pb-24">
            <div className="flex items-center justify-between">
              {renderBackButton(() => setActiveFeature(null), "بازگشت به خانه")}
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-sky-300 bg-clip-text text-transparent">
                {featureTitle}
              </h1>
              <div className="w-32"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  course: "آزمون دوره اول",
                  status: "completed",
                  score: 92,
                  date: "1403/09/20",
                  certificate: true,
                  questions: 20,
                  duration: "60 دقیقه",
                  difficulty: "مقدماتی",
                },
                {
                  course: "آزمون دوره دوم",
                  status: "completed",
                  score: 85,
                  date: "1403/10/05",
                  certificate: true,
                  questions: 25,
                  duration: "75 دقیقه",
                  difficulty: "متوسط",
                },
                {
                  course: "آزمون دوره سوم",
                  status: "available",
                  score: null,
                  date: null,
                  certificate: false,
                  questions: 30,
                  duration: "90 دقیقه",
                  difficulty: "متوسط",
                },
                {
                  course: "آزمون دوره چهارم",
                  status: "locked",
                  score: null,
                  date: null,
                  certificate: false,
                  questions: 15,
                  duration: "45 دقیقه",
                  difficulty: "مقدماتی",
                },
              ].map((exam, index) => {
                // تعیین رنگ دکمه بر اساس وضعیت
                let buttonClass = "";
                if (exam.status === "locked") {
                  buttonClass = "bg-slate-600/50 cursor-not-allowed";
                } else if (exam.status === "completed") {
                  // رنگ‌های مختلف برای آزمون‌های تکمیل شده
                  const colors = [
                    "bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white", // سبز
                    "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white", // نارنجی
                    "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white", // بنفش-صورتی
                    "bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-400 hover:to-purple-400 text-white", // نیلی-بنفش
                  ];
                  buttonClass = colors[index % colors.length];
                } else {
                  buttonClass = "bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white";
                }

                return (
                  <Card
                    key={index}
                    className="bg-slate-800/40 backdrop-blur-xl border-slate-700/50 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20"
                  >
                    <CardContent className="p-6 space-y-4">
                      <div className="flex items-start justify-between">
                        <h3 className="text-xl font-bold text-white">
                          {exam.course}
                        </h3>
                        <Badge
                          className={
                            exam.status === "completed"
                              ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/50"
                              : exam.status === "locked"
                                ? "bg-slate-500/20 text-slate-400 border border-slate-400/50"
                                : "bg-cyan-500/20 text-cyan-300 border border-cyan-400/50"
                          }
                        >
                          {exam.status === "completed"
                            ? "تکمیل شده"
                            : exam.status === "locked"
                              ? "قفل شده"
                              : "در دسترس"}
                        </Badge>
                      </div>
                      <div className="space-y-2 text-sm text-slate-300">
                        <div className="flex items-center gap-2">
                          <Target className="w-4 h-4 text-cyan-400" />
                          <span>{exam.questions} سوال</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-blue-400" />
                          <span>{exam.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Trophy className="w-4 h-4 text-amber-400" />
                          <span>سطح: {exam.difficulty}</span>
                        </div>
                        {exam.status === "completed" && (
                          <div className="flex items-center gap-2">
                            <Award className="w-4 h-4 text-emerald-400" />
                            <span>نمره: {exam.score}/100</span>
                          </div>
                        )}
                      </div>
                      <Button
                        className={`w-full ${buttonClass} font-semibold py-3 rounded-xl transition-all duration-300`}
                        disabled={exam.status === "locked"}
                      >
                        {exam.status === "locked" ? "قفل شده" : "شروع آزمون"}
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        );



case "live":
        return (
          <div className="space-y-8 pb-24">
            <div className="flex items-center justify-between">
              {renderBackButton(() => setActiveFeature(null), "بازگشت به خانه")}
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-sky-300 bg-clip-text text-transparent">
                {featureTitle}
              </h1>
              <div className="w-32"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "امشب لایو زنده",
                  mentor: "امیر سعیدی",
                  time: "امروز - 22:00",
                  duration: "2 ساعت",
                  participants: 145,
                  status: "live",
                  link: "https://www.twitch.tv/icyran",
                },
                {
                  title: "لایو بوتمپ",
                  mentor: "میلاد فتحی",
                  time: "فردا - 20:00",
                  duration: "1.5 ساعت",
                  participants: 89,
                  status: "upcoming",
                  link: "https://www.twitch.tv/icyran",
                },
                {
                  title: "لایو دانشجو های عزیز",
                  mentor: "نگار حسینی",
                  time: "شنبه - 16:00",
                  duration: "3 ساعت",
                  participants: 67,
                  status: "upcoming",
                  link: "https://www.twitch.tv/icyran",
                },
                {
                  title: "سشن پرسش و پاسخ",
                  mentor: "استاد رضایی",
                  time: "دیروز - 19:00",
                  duration: "1 ساعت",
                  participants: 234,
                  status: "ended",
                  link: "https://www.twitch.tv/icyran",
                },
              ].map((live, index) => (
                <Card
                  key={index}
                  className="bg-slate-800/40 backdrop-blur-xl border-slate-700/50 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105 cursor-pointer"
                  onClick={() => {
                    if (live.status !== "ended") {
                      window.open(live.link, "_blank");
                    }
                  }}
                >
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-start justify-between">
                      <h3 className="text-xl font-bold text-white">
                        {live.title}
                      </h3>
                      <Badge
                        className={
                          live.status === "live"
                            ? "bg-red-500/20 text-red-300 border border-red-400/50 animate-pulse"
                            : live.status === "upcoming"
                              ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/50"
                              : "bg-slate-500/20 text-slate-400 border border-slate-400/50"
                        }
                      >
                        {live.status === "live"
                          ? "🔴 زنده"
                          : live.status === "upcoming"
                            ? "به زودی"
                            : "پایان یافته"}
                      </Badge>
                    </div>
                    <div className="space-y-2 text-sm text-slate-300">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-cyan-400" />
                        <span>{live.mentor}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-blue-400" />
                        <span>
                          {live.time} - {live.duration}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-emerald-400" />
                        <span>{live.participants} شرکت‌کننده</span>
                      </div>
                    </div>
                    <a
                      href={live.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full block ${
                        live.status === "live"
                          ? "bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-400 hover:to-rose-400 text-white animate-pulse"
                          : live.status === "upcoming"
                            ? "bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white"
                            : "bg-slate-600/50 cursor-not-allowed pointer-events-none text-slate-400"
                      } font-semibold py-3 rounded-xl transition-all duration-300 text-center no-underline`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {live.status === "live"
                        ? "ورود به لایو"
                        : live.status === "upcoming"
                          ? "یادآوری بگذار"
                          : "مشاهده ضبط"}
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );


      case "challenges":
        return (
          <div className="space-y-8 pb-24">
            <div className="flex items-center justify-between">
              {renderBackButton(() => setActiveFeature(null), "بازگشت به خانه")}
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-sky-300 bg-clip-text text-transparent">
                {featureTitle}
              </h1>
              <div className="w-32"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "چالش ساخت Todo App",
                  difficulty: "مقدماتی",
                  prize: "500,000 تومان",
                  participants: 234,
                  deadline: "5 روز",
                  status: "active",
                },
                {
                  title: "مسابقه الگوریتم",
                  difficulty: "پیشرفته",
                  prize: "2,000,000 تومان",
                  participants: 89,
                  deadline: "12 روز",
                  status: "active",
                },
                {
                  title: "چالش UI/UX Design",
                  difficulty: "متوسط",
                  prize: "1,000,000 تومان",
                  participants: 156,
                  deadline: "8 روز",
                  status: "active",
                },
                {
                  title: "هکاتون AI",
                  difficulty: "پیشرفته",
                  prize: "5,000,000 تومان",
                  participants: 445,
                  deadline: "پایان یافته",
                  status: "ended",
                },
              ].map((challenge, index) => (
                <Card
                  key={index}
                  className="bg-slate-800/40 backdrop-blur-xl border-slate-700/50 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105"
                >
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-start justify-between">
                      <h3 className="text-xl font-bold text-white">
                        {challenge.title}
                      </h3>
                      <Badge
                        className={
                          challenge.status === "active"
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/50"
                            : "bg-slate-500/20 text-slate-400 border border-slate-400/50"
                        }
                      >
                        {challenge.status === "active" ? "فعال" : "پایان یافته"}
                      </Badge>
                    </div>
                    <div className="space-y-2 text-sm text-slate-300">
                      <div className="flex items-center gap-2">
                        <Trophy className="w-4 h-4 text-amber-400" />
                        <span>سطح: {challenge.difficulty}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-yellow-400" />
                        <span>جایزه: {challenge.prize}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-blue-400" />
                        <span>{challenge.participants} شرکت‌کننده</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-cyan-400" />
                        <span>مهلت: {challenge.deadline}</span>
                      </div>
                    </div>
                    <Button
                      className={`w-full ${
                        challenge.status === "active"
                          ? "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white"
                          : "bg-slate-600/50 cursor-not-allowed text-slate-400"
                      } font-semibold py-3 rounded-xl transition-all duration-300`}
                      disabled={challenge.status === "ended"}
                    >
                      {challenge.status === "active"
                        ? "شرکت در چالش"
                        : "مشاهده نتایج"}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

        case "register":
        return (
          <div className="space-y-8 pb-24">
            <div className="flex items-center justify-between">
              {renderBackButton(() => setActiveFeature(null), "بازگشت به خانه")}
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-sky-300 bg-clip-text text-transparent">
                ارسال تیکت
              </h1>
              <div className="w-32"></div>
            </div>

            <Card className="bg-slate-800/40 backdrop-blur-xl border-slate-700/50 max-w-2xl mx-auto shadow-2xl">
              <CardContent className="p-8 space-y-6">
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 mx-auto bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center shadow-2xl">
                    <AlertCircle className="w-10 h-10 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">
                    پشتیبانی ICYRAN
                  </h2>
                  <p className="text-slate-400">
                    ۲۴ ساعته، ۷ روز هفته در کنار شما هستیم
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-white font-medium mb-2">
                      عنوان تیکت
                    </label>
                    <input
                      type="text"
                      placeholder="مثال: مشکل در دسترسی به دوره"
                      className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white placeholder:text-slate-400 focus:outline-none focus:border-amber-400/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-white font-medium mb-2">
                      اولویت
                    </label>
                    <select className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-400/50 transition-colors">
                      <option value="normal" className="bg-slate-800">عادی</option>
                      <option value="important" className="bg-slate-800">مهم</option>
                      <option value="urgent" className="bg-slate-800">فوری</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-white font-medium mb-2">
                      دسته‌بندی
                    </label>
                    <select className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-400/50 transition-colors">
                      <option value="technical" className="bg-slate-800">مشکل فنی</option>
                      <option value="financial" className="bg-slate-800">مسائل مالی</option>
                      <option value="educational" className="bg-slate-800">آموزشی</option>
                      <option value="other" className="bg-slate-800">سایر</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-white font-medium mb-2">
                      شرح مشکل
                    </label>
                    <textarea
                      rows="5"
                      placeholder="مشکل خود را به طور کامل توضیح دهید..."
                      className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white placeholder:text-slate-400 focus:outline-none focus:border-amber-400/50 transition-colors resize-none"
                    ></textarea>
                  </div>
                  <div>
                    <label className="block text-white font-medium mb-2">
                      پیوست (اختیاری)
                    </label>
                    <div className="border-2 border-dashed border-slate-700/50 rounded-xl p-6 text-center hover:border-amber-400/50 transition-colors cursor-pointer">
                      <input type="file" className="hidden" id="file-upload" />
                      <label htmlFor="file-upload" className="cursor-pointer">
                        <div className="flex flex-col items-center gap-2">
                          <span className="text-3xl">📎</span>
                          <span className="text-slate-400">برای آپلود فایل کلیک کنید</span>
                          <span className="text-xs text-slate-500">حداکثر حجم: ۱۰ مگابایت</span>
                        </div>
                      </label>
                    </div>
                  </div>
                </div>

                <Button className="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 hover:from-amber-400 hover:via-orange-400 hover:to-red-400 text-white font-bold py-4 rounded-xl text-lg transition-all duration-300 shadow-lg shadow-orange-500/50 hover:shadow-xl hover:shadow-orange-500/70 hover:scale-105">
                  ارسال تیکت
                </Button>

                <p className="text-center text-slate-400 text-sm">
                  تیم پشتیبانی حداکثر خلال ۲۴ ساعت پاسخگو خواهد بود
                </p>
              </CardContent>
            </Card>
          </div>
        );

      case "startup":
        return (
          <div className="space-y-8 pb-24">
            <div className="flex items-center justify-between">
              {renderBackButton(() => setActiveFeature(null), "بازگشت به خانه")}
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-sky-300 bg-clip-text text-transparent">
                {featureTitle}
              </h1>
              <div className="w-32"></div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "پلتفرم آموزش آنلاین",
                  category: "EdTech",
                  stage: "MVP",
                  team: 4,
                  funding: "در جستجوی سرمایه",
                },
                {
                  title: "اپلیکیشن فروشگاهی",
                  category: "E-commerce",
                  stage: "ایده",
                  team: 2,
                  funding: "بوت‌استرپ",
                },
                {
                  title: "سیستم مدیریت پروژه",
                  category: "SaaS",
                  stage: "محصول",
                  team: 6,
                  funding: "سرمایه‌گذاری شده",
                },
                {
                  title: "شبکه اجتماعی توسعه‌دهندگان",
                  category: "Social",
                  stage: "رشد",
                  team: 8,
                  funding: "سرمایه‌گذاری شده",
                },
                {
                  title: "ابزار تحلیل داده",
                  category: "Analytics",
                  stage: "MVP",
                  team: 3,
                  funding: "در جستجوی سرمایه",
                },
                {
                  title: "پلتفرم فریلنسری",
                  category: "Marketplace",
                  stage: "ایده",
                  team: 5,
                  funding: "بوت‌استرپ",
                },
              ].map((startup, index) => (
                <Card
                  key={index}
                  className="bg-slate-800/40 backdrop-blur-xl border-slate-700/50 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105"
                >
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-start justify-between">
                      <h3 className="text-xl font-bold text-white">
                        {startup.title}
                      </h3>
                      <Badge className="bg-violet-500/20 text-violet-300 border border-violet-400/50">
                        {startup.category}
                      </Badge>
                    </div>
                    <div className="space-y-2 text-sm text-slate-300">
                      <div className="flex items-center gap-2">
                        <Rocket className="w-4 h-4 text-cyan-400" />
                        <span>مرحله: {startup.stage}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-blue-400" />
                        <span>{startup.team} نفر تیم</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-emerald-400" />
                        <span>{startup.funding}</span>
                      </div>
                    </div>
                    <Button className="w-full bg-gradient-to-r from-violet-500 to-purple-500 hover:from-violet-400 hover:to-purple-400 text-white font-semibold py-3 rounded-xl transition-all duration-300">
                      مشاهده جزئیات
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

        case "projects":
        return (
          <div className="space-y-8 pb-24">
            <div className="flex items-center justify-between">
              {renderBackButton(() => setActiveFeature(null), "بازگشت به خانه")}
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-sky-300 bg-clip-text text-transparent">
                پروژه‌های پیشنهادی
              </h1>
              <div className="w-32"></div>
            </div>

           {/* شرایط و ضوابط */}
<Card className="bg-slate-800/90 backdrop-blur-xl border-cyan-500/30 shadow-2xl">
  <CardContent className="p-6">
    <div className="flex items-start gap-4">
      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center flex-shrink-0 shadow-lg">
        <Trophy className="w-6 h-6 text-white" />
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-bold text-white">شرایط ورود به پروژه‌ها</h3>
        <p className="text-slate-200 text-sm leading-relaxed">
          برای شرکت در پروژه‌ها، باید حداقل ۷۰٪ از دوره مرتبط رو گذرانده باشید. 
          پروژه‌ها به صورت تیمی یا انفرادی قابل انجام هستن و در پایان به بهترین‌ها گواهی و هدایای ویژه تعلق می‌گیره.
        </p>
        <div className="flex gap-4 mt-2 text-xs">
          <span className="flex items-center gap-1 text-emerald-400">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
            گواهی معتبر
          </span>
          <span className="flex items-center gap-1 text-amber-400">
            <span className="w-1.5 h-1.5 bg-amber-400 rounded-full"></span>
            هدیه ویژه
          </span>
          <span className="flex items-center gap-1 text-cyan-400">
            <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
            پشتیبانی کامل
          </span>
        </div>
      </div>
    </div>
  </CardContent>
</Card>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "وبسایت فروشگاهی",
                  tech: "React, Node.js, MongoDB",
                  status: "available",
                  difficulty: "پیشرفته",
                  teamSize: "۳ نفره",
                  duration: "۴ هفته",
                  applicants: 12,
                  deadline: "۳ روز باقیمانده",
                },
                {
                  title: "اپلیکیشن موبایل Todo",
                  tech: "React Native, Firebase",
                  status: "available",
                  difficulty: "متوسط",
                  teamSize: "۲ نفره",
                  duration: "۲ هفته",
                  applicants: 8,
                  deadline: "۵ روز باقیمانده",
                },
                {
                  title: "داشبورد مدیریتی",
                  tech: "Next.js, Tailwind CSS",
                  status: "available",
                  difficulty: "متوسط",
                  teamSize: "انفرادی",
                  duration: "۳ هفته",
                  applicants: 15,
                  deadline: "۲ روز باقیم��نده",
                },
                {
                  title: "چت‌بات هوشمند",
                  tech: "Python, TensorFlow",
                  status: "available",
                  difficulty: "پیشرفته",
                  teamSize: "۴ نفره",
                  duration: "۵ هفته",
                  applicants: 6,
                  deadline: "۷ روز باقیمانده",
                },
              ].map((project, index) => {
                // رنگ‌های مختلف برای پروژه‌ها
                const colors = [
                  "from-cyan-500 to-blue-500",
                  "from-purple-500 to-pink-500",
                  "from-emerald-500 to-teal-500",
                  "from-orange-500 to-red-500",
                ];
                
                return (
                  <Card
                    key={index}
                    className="bg-slate-800/40 backdrop-blur-xl border-slate-700/50 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105 group"
                  >
                    <CardContent className="p-6 space-y-4">
                      <div className="flex items-start justify-between">
                        <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-blue-400 transition-all">
                          {project.title}
                        </h3>
                        <Badge className="bg-amber-500/20 text-amber-300 border border-amber-400/50">
                          {project.difficulty}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2 text-sm text-slate-300">
                        <div className="flex items-center gap-2">
                          <Code className="w-4 h-4 text-cyan-400" />
                          <span>{project.tech}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-blue-400" />
                          <span>تیم {project.teamSize}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-amber-400" />
                          <span>{project.duration}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sm py-2 border-t border-slate-700/50">
                        <span className="text-slate-400">متقاضیان: {project.applicants} نفر</span>
                        <span className="text-rose-400 font-medium">{project.deadline}</span>
                      </div>

                      <Button
                        className={`w-full bg-gradient-to-r ${colors[index % colors.length]} hover:opacity-90 text-white font-bold py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1`}
                      >
                        ثبت‌نام در پروژه
                      </Button>

                      <p className="text-center text-xs text-slate-400">
                        پیش‌نیاز: اتمام ۷۰٪ دوره
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        );

case "certificates":
        return (
          <div className="space-y-8 pb-24">
            <div className="flex items-center justify-between">
              {renderBackButton(() => setActiveFeature(null), "بازگشت به خانه")}
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-sky-300 bg-clip-text text-transparent">
                {featureTitle}
              </h1>
              <div className="w-32"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  course: "دوره جامع HTML & CSS",
                  date: "1403/09/20",
                  score: 92,
                  id: "ICYRAN-2024-001",
                  verified: true,
                },
                {
                  course: "دوره پیشرفته JavaScript",
                  date: "1403/10/05",
                  score: 85,
                  id: "ICYRAN-2024-002",
                  verified: true,
                },
                {
                  course: "دوره React و Next.js",
                  date: "1403/10/15",
                  score: 88,
                  id: "ICYRAN-2024-003",
                  verified: true,
                },
                {
                  course: "دوره Python برای AI",
                  date: "1403/09/10",
                  score: 90,
                  id: "ICYRAN-2024-004",
                  verified: true,
                },
              ].map((cert, index) => {
                // رنگ‌های مختلف برای هر گواهی
                const gradients = [
                  "from-blue-900/40 via-indigo-900/40 to-purple-900/40 border-blue-500/30 hover:border-blue-400/60",
                  "from-emerald-900/40 via-teal-900/40 to-cyan-900/40 border-emerald-500/30 hover:border-emerald-400/60",
                  "from-amber-900/40 via-orange-900/40 to-red-900/40 border-amber-500/30 hover:border-amber-400/60",
                  "from-purple-900/40 via-pink-900/40 to-rose-900/40 border-purple-500/30 hover:border-purple-400/60",
                ];

                const iconGradients = [
                  "from-blue-400 to-indigo-500",
                  "from-emerald-400 to-teal-500",
                  "from-amber-400 to-orange-500",
                  "from-purple-400 to-pink-500",
                ];

                return (
                  <Card
                    key={index}
                    className={`bg-gradient-to-br ${gradients[index % gradients.length]} backdrop-blur-xl border-2 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-${['blue', 'emerald', 'amber', 'purple'][index % 4]}-500/30 group`}
                  >
                    <CardContent className="p-6 space-y-4">
                      {/* هدر گواهی با افکت طلایی */}
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-amber-400/20 blur-xl rounded-full"></div>
                        <div className="flex items-start justify-between relative">
                          <div className={`w-16 h-16 bg-gradient-to-br ${iconGradients[index % iconGradients.length]} rounded-2xl flex items-center justify-center shadow-2xl transform rotate-3 group-hover:rotate-6 transition-all duration-300`}>
                            <Award className="w-8 h-8 text-white" />
                          </div>
                          {cert.verified && (
                            <Badge className="bg-gradient-to-r from-emerald-500 to-green-500 text-white border-0 shadow-lg px-3 py-1">
                              <span className="flex items-center gap-1">
                                ✓ تایید شده
                              </span>
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* محتوای گواهی */}
                      <div className="space-y-3">
                        <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-yellow-400 group-hover:to-amber-400 transition-all duration-300">
                          {cert.course}
                        </h3>
                        
                        {/* باکس اطلاعات با افکت شیشه‌ای */}
                        <div className="bg-slate-900/30 backdrop-blur-sm rounded-xl p-3 space-y-2 border border-white/5">
                          <div className="flex items-center gap-2 text-sm">
                            <Clock className="w-4 h-4 text-cyan-400" />
                            <span className="text-slate-300">تاریخ صدور:</span>
                            <span className="text-white font-medium mr-auto">{cert.date}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Trophy className="w-4 h-4 text-amber-400" />
                            <span className="text-slate-300">نمره:</span>
                            <span className="text-white font-medium mr-auto">{cert.score}/100</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <GraduationCap className="w-4 h-4 text-purple-400" />
                            <span className="text-slate-300">شناسه:</span>
                            <span className="text-white font-mono text-xs mr-auto">{cert.id}</span>
                          </div>
                        </div>

                        {/* مهر اعتبارسنجی */}
                        <div className="flex justify-end">
                          <div className="flex items-center gap-1 text-xs text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full">
                            <span className="w-1 h-1 bg-emerald-400 rounded-full"></span>
                            قابل اعتبارسنجی آنلاین
                          </div>
                        </div>
                      </div>

                      {/* دکمه‌های عملیات */}
                      <div className="flex gap-3 pt-2">
                        <Button className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-semibold py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 group">
                          <span className="flex items-center justify-center gap-2">
                            📥 دانلود PDF
                          </span>
                        </Button>
                        <Button className="flex-1 bg-gradient-to-r from-slate-700 to-slate-600 hover:from-slate-600 hover:to-slate-500 text-white font-semibold py-3 rounded-xl border border-white/10 hover:border-cyan-400/50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                          <span className="flex items-center justify-center gap-2">
                            🔗 اشتراک‌گذاری
                          </span>
                        </Button>
                      </div>

                      {/* افکت براق روی کارت */}
                      <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-2xl"></div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-8 pb-24">
            <div className="flex items-center justify-between">
              {renderBackButton(() => setActiveFeature(null), "بازگشت به خانه")}
              <h1 className="text-3xl font-bold text-white">{featureTitle}</h1>
              <div className="w-32"></div>
            </div>
            <Card className="bg-slate-800/40 backdrop-blur-xl border-slate-700/50">
              <CardContent className="p-8">
                <p className="text-white text-lg">
                  بخش {featureTitle} در حال توسعه است...
                </p>
              </CardContent>
            </Card>
          </div>
        );
    }
  };

 const renderProfile = () => {
  return (
    <div className="min-h-screen flex items-start justify-center p-4 pt-32">
      {/* کارت پروفایل - خفن و شیک */}
      <div className="w-full max-w-md bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl shadow-2xl p-8 border border-slate-700 relative overflow-hidden group">
        
        {/* افکت‌های نورانی در پس‌زمینه کارت */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-transparent to-blue-600/10"></div>
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl"></div>
        
        {/* خط نورانی بالای کارت */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-purple-400 to-transparent"></div>
        
        <div className="relative flex flex-col items-center text-center space-y-7">
          
          {/* آواتار با طراحی خاص */}
          <div className="relative">
            {/* حلقه‌های دور آواتار */}
            <div className="absolute -inset-3 bg-gradient-to-r from-purple-500/30 to-blue-500/30 rounded-full blur-md"></div>
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full"></div>
            
            {/* خود آواتار */}
            <div className="relative w-28 h-28 bg-gradient-to-br from-purple-500 via-purple-600 to-blue-600 rounded-full flex items-center justify-center shadow-2xl ring-4 ring-purple-400/20">
              <User className="w-14 h-14 text-white" />
            </div>
            
            {/* نشان آنلاین */}
            <div className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 rounded-full border-4 border-slate-800 ring-2 ring-green-400/50"></div>
          </div>

          {/* اطلاعات کاربر - فقط اسم */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-white"> ICYRAN</h1>
            <p className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-blue-300 text-sm font-medium">
              ICYRAN داشبورد
            </p>
          </div>

          {/* دکمه ورود به پنل - خفن */}
          <a
            href="/panel"
            className="w-full bg-gradient-to-r from-purple-600 via-purple-500 to-blue-600 hover:from-purple-700 hover:via-purple-600 hover:to-blue-700 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/50 flex items-center justify-center gap-3 text-lg relative overflow-hidden group/btn"
          >
            {/* افکت نورانی روی دکمه */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-500"></div>
            <span>و��ود به پنل کاربری</span>
            <ArrowLeft className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
          </a>

          {/* خط جداکننده ظریف */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent"></div>

          {/* فقط اسم ICYRAN در پایین */}
          <div className="text-sm text-gray-400">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 font-bold">
              ICYRAN
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}; 

  const renderCompetition = () => {
    if (showCompetitionLeaderboard) {
      const leaderboard =
        competitionLeaderboards[
          showCompetitionLeaderboard as keyof typeof competitionLeaderboards
        ];
      const title =
        showCompetitionLeaderboard === "shuttle"
          ? "🪐 مشاهده رقابت‌های بوت کمپ آیسیران"
          : "🏆 مشاهده رقابت دانشجوهای اصلی آیسیران";

      return (
        <div className="relative min-h-screen overflow-hidden">
          {/* Background Galaxy - Teal Theme */}
          <div className="fixed inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a] via-[#0a1a2a] to-[#0a0a0f]"></div>

            {/* Stars */}
            <div className="absolute inset-0">
              {[...Array(80)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-[1px] h-[1px] bg-white rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animation: `twinkle ${Math.random() * 3 + 2}s infinite`,
                    opacity: Math.random() * 0.8 + 0.2,
                  }}
                ></div>
              ))}
            </div>

            {/* Teal Nebula Effects */}
            <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-teal-900/15 rounded-full blur-[80px]"></div>
            <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-teal-800/10 rounded-full blur-[60px]"></div>

            {/* Teal Grid Lines */}
            <div className="absolute inset-0 opacity-[0.08]">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `linear-gradient(to right, #0d9488 0.5px, transparent 0.5px),
                              linear-gradient(to bottom, #0d9488 0.5px, transparent 0.5px)`,
                  backgroundSize: "40px 40px",
                }}
              ></div>
            </div>
          </div>

          {/* Content - Higher Up */}
          <div className="relative z-10 pt-4 px-4">
            {/* Header - Compact */}
            <div className="flex items-center justify-between max-w-6xl mx-auto mb-6">
              {renderBackButton(
                () => setShowCompetitionLeaderboard(null),
                "بازگشت",
              )}

              <div className="text-center">
                <div className="inline-block relative">
                  <h1 className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-teal-300 via-cyan-300 to-teal-400 bg-clip-text text-transparent animate-gradient">
                    {title}
                  </h1>
                  <div className="absolute -bottom-1.5 left-1/2 transform -translate-x-1/2 w-20 sm:w-24 h-0.5 bg-gradient-to-r from-teal-500/0 via-teal-500 to-teal-500/0 rounded-full"></div>
                </div>
                <p className="text-white/70 text-xs mt-1">
                  جدول رده‌بندی برترین‌ها
                </p>
              </div>

              <div className="w-16 sm:w-20"></div>
            </div>

            {/* Leaderboard Container - Tighter and Higher */}
            <div className="max-w-4xl mx-auto">
              {/* Top 3 Podium - More Compact */}
              {leaderboard.slice(0, 3).length > 0 && (
                <div className="flex justify-center items-end gap-3 sm:gap-4 md:gap-6 mb-8 h-48 sm:h-52">
                  {leaderboard.slice(0, 3).map((p, idx) => (
                    <div
                      key={idx}
                      className={`relative group ${idx === 1 ? "order-first" : ""}`}
                    >
                      {/* Podium Base */}
                      <div
                        className={`
                      relative rounded-t-xl sm:rounded-t-2xl flex flex-col items-center justify-end
                      ${
                        idx === 0
                          ? "w-20 sm:w-24 h-32 bg-gradient-to-b from-amber-900/50 to-amber-800/70"
                          : idx === 1
                            ? "w-24 sm:w-28 h-36 bg-gradient-to-b from-slate-800/50 to-slate-700/70"
                            : "w-16 sm:w-20 h-28 bg-gradient-to-b from-orange-900/50 to-amber-800/70"
                      }
                      border-2 ${idx === 0 ? "border-amber-500/50" : idx === 1 ? "border-slate-400/50" : "border-orange-500/50"}
                      shadow-lg
                    `}
                      >
                        {/* Crown for 1st */}
                        {idx === 0 && (
                          <div className="absolute -top-5 sm:-top-6 left-1/2 transform -translate-x-1/2 text-xl sm:text-2xl">
                            👑
                          </div>
                        )}

                        {/* Avatar on Podium */}
                        <div
                          className={`
                        absolute -top-10 sm:-top-12 left-1/2 transform -translate-x-1/2
                        w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-lg sm:text-xl font-bold
                        border-3 ${idx === 0 ? "border-amber-400" : idx === 1 ? "border-slate-300" : "border-orange-400"}
                        ${
                          p.rank === 1
                            ? "bg-gradient-to-br from-amber-400 to-yellow-500"
                            : p.rank === 2
                              ? "bg-gradient-to-br from-slate-300 to-slate-400"
                              : "bg-gradient-to-br from-orange-400 to-amber-600"
                        }
                        shadow-md
                      `}
                        >
                          {p.avatar}
                        </div>

                        {/* Rank Number */}
                        <div className="absolute top-2 text-2xl sm:text-3xl font-black opacity-40">
                          #{p.rank}
                        </div>

                        {/* Name & Score */}
                        <div className="text-center p-2 sm:p-3">
                          <h3 className="text-white font-bold text-xs sm:text-sm mb-1 truncate px-1">
                            {p.name}
                          </h3>
                          <div className="flex items-center justify-center gap-1">
                            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-teal-400 animate-pulse"></div>
                            <span className="text-teal-300 font-bold text-xs sm:text-sm">
                              {p.score.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Glow Effect */}
                      <div
                        className={`
                      absolute inset-0 rounded-xl sm:rounded-2xl opacity-0 group-hover:opacity-100
                      transition-opacity duration-300 blur-lg -z-10
                      ${idx === 0 ? "bg-amber-500/20" : idx === 1 ? "bg-slate-400/20" : "bg-orange-500/20"}
                    `}
                      ></div>
                    </div>
                  ))}
                </div>
              )}

              {/* Rest of Leaderboard - Tighter */}
              <div className="space-y-2 sm:space-y-3">
                {leaderboard.slice(3).map((participant, index) => (
                  <div
                    key={index + 3}
                    className="group relative animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.03}s` }}
                  >
                    <div className="relative bg-gradient-to-r from-slate-900/70 to-slate-800/50 backdrop-blur-xl rounded-lg sm:rounded-xl p-3 sm:p-4 transition-all duration-300 hover:scale-[1.01] border border-slate-700/50 hover:border-teal-500/50">
                      <div className="relative flex items-center gap-3 sm:gap-4">
                        {/* Rank */}
                        <div className="flex-shrink-0">
                          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-gradient-to-br from-teal-900/60 to-teal-800/60 border border-teal-500/30 text-sm sm:text-base font-bold text-teal-300">
                            #{participant.rank}
                          </div>
                        </div>

                        {/* Avatar */}
                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-gradient-to-br from-teal-600 to-teal-700 text-white text-sm sm:text-base font-bold shadow-md">
                          {participant.avatar}
                        </div>

                        {/* Info - More Compact */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <h3 className="text-sm sm:text-base font-bold text-white truncate">
                              {participant.name}
                            </h3>
                            <span className="text-lg sm:text-xl flex-shrink-0">
                              {participant.badge}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1">
                              <div className="w-2 h-2 sm:w-2.5 sm:h-2.5">
                                <div className="w-full h-full bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full animate-pulse"></div>
                              </div>
                              <span className="text-teal-300 font-bold text-xs sm:text-sm">
                                {participant.score.toLocaleString()} امتیاز
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="relative min-h-screen overflow-hidden">
        {/* Teal Holographic Background */}
        <div className="fixed inset-0 z-0">
          {/* Base Gradient - Teal Theme */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#134e4a] to-[#0a1a2a]"></div>

          {/* Teal Animated Grid */}
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle at 25% 25%, #0d9488 0.3px, transparent 0.3px),
                            radial-gradient(circle at 75% 75%, #14b8a6 0.3px, transparent 0.3px)`,
                backgroundSize: "60px 60px",
                animation: "gridMove 20s linear infinite",
              }}
            ></div>
          </div>

          {/* Teal Floating Shapes */}
          <div className="absolute top-10 left-10 w-40 h-40 sm:w-48 sm:h-48 bg-gradient-to-r from-teal-500/10 to-cyan-500/10 rounded-full blur-2xl animate-float-slow"></div>
          <div className="absolute bottom-10 right-10 w-48 h-48 sm:w-56 sm:h-56 bg-gradient-to-r from-teal-500/5 to-cyan-500/5 rounded-full blur-2xl animate-float-slower"></div>
        </div>

        {/* Main Content - MUCH HIGHER */}
        <div className="relative z-10 pt-0">
          {/* ICYRAN Logo - Beautiful Styled */}
          <div className="text-center px-4 mb-1 sm:mb-2 pt-2">
            <div className="inline-block relative group">
              {/* Glow Effect */}
              <div className="absolute -inset-3 sm:-inset-4 bg-gradient-to-r from-teal-500/30 via-cyan-500/30 to-teal-500/30 rounded-full blur-lg sm:blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>

              {/* ICYRAN Text with Amazing Effects */}
              <div className="relative">
                <span className="text-4xl sm:text-5xl md:text-6xl font-black tracking-widest bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-500 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                  ICYRAN
                </span>

                {/* Animated Underline */}
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-32 sm:w-40 h-1 bg-gradient-to-r from-teal-500/0 via-cyan-500 to-teal-500/0 rounded-full group-hover:w-36 sm:group-hover:w-48 transition-all duration-300"></div>

                {/* Floating Particles Around Text */}
                <div className="absolute -top-2 -left-2 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                <div className="absolute -top-2 -right-2 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-teal-400 rounded-full animate-pulse animation-delay-300"></div>
                <div className="absolute -bottom-2 -left-4 w-1 h-1 sm:w-1.5 sm:h-1.5 bg-cyan-300 rounded-full animate-pulse animation-delay-600"></div>
                <div className="absolute -bottom-2 -right-4 w-1 h-1 sm:w-1.5 sm:h-1.5 bg-teal-300 rounded-full animate-pulse animation-delay-900"></div>
              </div>

              {/* Subtitle */}
              <p className="text-teal-300/80 text-xs sm:text-sm mt-0.5 font-light tracking-widest">
                ICE • CYBER • RANGERS
              </p>
            </div>
          </div>


          {/* Header - Higher and Compact */}
          <div className="text-center px-4 mb-2 sm:mb-3">
            <div className="inline-block relative group">
              <div className="absolute -inset-2 sm:-inset-2.5 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <h2 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-teal-300 via-cyan-300 to-teal-400 bg-clip-text text-transparent relative">
                🌟 رویدادهای ویژه آیسیران
              </h2>
              <div className="absolute -bottom-0.5 left-1/2 transform -translate-x-1/2 w-10 sm:w-12 h-0.5 bg-gradient-to-r from-teal-500/0 via-teal-500 to-teal-500/0 rounded-full group-hover:w-12 sm:group-hover:w-14 transition-all duration-300"></div>
            </div>
            <p className="text-white/80 text-xs sm:text-sm mt-0.5 font-medium">
              مشاهده رقابت‌های فعال و جدول امتیازات
            </p>
          </div>

          {/* Events Gallery - MOVED MUCH MUCH HIGHER */}
          <div className="flex flex-col lg:flex-row items-center justify-center gap-2 sm:gap-3 px-3 sm:px-4 max-w-5xl mx-auto mt-1">
            {/* Event 1 - Shuttle - Higher and Compact */}
            <div
              className="group relative cursor-pointer w-full max-w-sm lg:w-1/2"
              onClick={() => setShowCompetitionLeaderboard("shuttle")}
            >
              {/* Teal Holographic Effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-teal-500/30 via-cyan-500/30 to-teal-500/30 rounded-lg sm:rounded-xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Main Container - Compact */}
              <div className="relative bg-gradient-to-br from-slate-900/70 to-slate-800/50 backdrop-blur-xl rounded-lg sm:rounded-xl p-2.5 sm:p-3 border border-teal-500/30 hover:border-teal-300/50 transition-all duration-200 overflow-hidden">
                {/* Image Frame - Compact */}
                <div className="relative w-full h-28 sm:h-32 rounded-md sm:rounded-lg overflow-hidden mb-2 sm:mb-2.5 group-hover:shadow-lg group-hover:shadow-teal-500/15 transition-all duration-200">
                  <img
                    src="https://tanvarz.ir/wp-content/uploads/2018/11/Fitness-boot-camp-2.jpg"
                    alt="بوت کمپ آیسیران"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                  {/* Floating Badge */}
                  <div className="absolute top-1 right-1 sm:top-1.5 sm:right-1.5">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full blur-xs"></div>
                      <span className="relative bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-xs px-1.5 py-0.5 rounded-full font-bold flex items-center gap-0.5">
                        ⚡ ویژه
                      </span>
                    </div>
                  </div>

                  {/* Title Overlay */}
                  <div className="absolute bottom-1 sm:bottom-1.5 left-1 sm:left-1.5 right-1 sm:right-1.5">
                    <h3 className="text-white text-xs sm:text-sm font-bold mb-0.5">
                      بوت کمپ حرفه‌ای
                    </h3>
                    <div className="flex items-center gap-1">
                      <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-teal-400 rounded-full animate-pulse"></div>
                      <p className="text-teal-100 text-xs">آموزش فشرده</p>
                    </div>
                  </div>
                </div>

                {/* Content - More Compact */}
                <div className="space-y-2 sm:space-y-2.5">
                  {/* Main Title - Changed Text */}
                  <div className="text-center">
                    <h4 className="text-white text-sm sm:text-base font-bold mb-0.5">
                      🚀 مشاهده رقابت‌های بوت کمپ آیسیران
                    </h4>
                    <p className="text-teal-300 text-xs">
                      جدول امتیازات شرکت‌کنندگان
                    </p>
                  </div>

                  {/* Stats - Very Compact */}
                  <div className="flex items-center justify-around bg-slate-800/60 rounded-md sm:rounded-lg p-1 sm:p-1.5">
                    <div className="text-center">
                      <div className="text-teal-300 text-sm sm:text-base font-bold">
                        ۸+
                      </div>
                      <div className="text-white/70 text-xs">هفته</div>
                    </div>
                    <div className="h-3 sm:h-4 w-px bg-teal-500/30"></div>
                    <div className="text-center">
                      <div className="text-teal-300 text-sm sm:text-base font-bold">
                        ۱۵۰+
                      </div>
                      <div className="text-white/70 text-xs">شرکت‌کننده</div>
                    </div>
                    <div className="h-3 sm:h-4 w-px bg-teal-500/30"></div>
                    <div className="text-center">
                      <div className="text-teal-300 text-sm sm:text-base font-bold">
                        🏆
                      </div>
                      <div className="text-white/70 text-xs">رقابت</div>
                    </div>
                  </div>

                  {/* CTA Button - Compact */}
                  <button className="group/btn w-full bg-gradient-to-r from-teal-600 to-cyan-700 hover:from-teal-500 hover:to-cyan-600 text-white font-bold rounded-md sm:rounded-lg py-1 sm:py-1.5 text-xs sm:text-sm transition-all duration-200 hover:scale-[1.02] hover:shadow-md hover:shadow-teal-500/20 flex items-center justify-center gap-1">
                    <span>مشاهده جدول رده‌بندی</span>
                    <span className="transform group-hover/btn:translate-x-0.5 transition-transform duration-200">
                      →
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Event 2 - Main Competition - Higher and Compact */}
            <div
              className="group relative cursor-pointer w-full max-w-sm lg:w-1/2"
              onClick={() => setShowCompetitionLeaderboard("main")}
            >
              {/* Teal Holographic Effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-teal-500/30 via-emerald-500/30 to-teal-500/30 rounded-lg sm:rounded-xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Main Container - Compact */}
              <div className="relative bg-gradient-to-br from-slate-900/70 to-slate-800/50 backdrop-blur-xl rounded-lg sm:rounded-xl p-2.5 sm:p-3 border border-emerald-500/30 hover:border-emerald-300/50 transition-all duration-200 overflow-hidden">
                {/* Image Frame - Compact */}
                <div className="relative w-full h-28 sm:h-32 rounded-md sm:rounded-lg overflow-hidden mb-2 sm:mb-2.5 group-hover:shadow-lg group-hover:shadow-emerald-500/15 transition-all duration-200">
                  <img
                    src="https://newsmedia.tasnimnews.com/Tasnim/Uploaded/Image/1398/12/07/13981207210241690197957210.jpeg"
                    alt="رقابت دانشجوهای اصلی"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                  {/* Floating Badge */}
                  <div className="absolute top-1 right-1 sm:top-1.5 sm:right-1.5">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full blur-xs"></div>
                      <span className="relative bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs px-1.5 py-0.5 rounded-full font-bold flex items-center gap-0.5">
                        🔥 رقابتی
                      </span>
                    </div>
                  </div>

                  {/* Title Overlay */}
                  <div className="absolute bottom-1 sm:bottom-1.5 left-1 sm:left-1.5 right-1 sm:right-1.5">
                    <h3 className="text-white text-xs sm:text-sm font-bold mb-0.5">
                      مسابقه دانشجویی
                    </h3>
                    <div className="flex items-center gap-1">
                      <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-emerald-400 rounded-full animate-pulse"></div>
                      <p className="text-emerald-100 text-xs">سطح دانشگاهی</p>
                    </div>
                  </div>
                </div>

                {/* Content - More Compact */}
                <div className="space-y-2 sm:space-y-2.5">
                  {/* Main Title - Changed Text */}
                  <div className="text-center">
                    <h4 className="text-white text-sm sm:text-base font-bold mb-0.5">
                      🏆 مشاهده رقابت دانشجوهای اصلی آیسیران
                    </h4>
                    <p className="text-emerald-300 text-xs">
                      نمایش توانمندی‌های برتر
                    </p>
                  </div>

                  {/* Stats - Very Compact */}
                  <div className="flex items-center justify-around bg-slate-800/60 rounded-md sm:rounded-lg p-1 sm:p-1.5">
                    <div className="text-center">
                      <div className="text-emerald-300 text-sm sm:text-base font-bold">
                        ۱۲+
                      </div>
                      <div className="text-white/70 text-xs">دوره</div>
                    </div>
                    <div className="h-3 sm:h-4 w-px bg-emerald-500/30"></div>
                    <div className="text-center">
                      <div className="text-emerald-300 text-sm sm:text-base font-bold">
                        ۳۰۰+
                      </div>
                      <div className="text-white/70 text-xs">شرکت‌کننده</div>
                    </div>
                    <div className="h-3 sm:h-4 w-px bg-emerald-500/30"></div>
                    <div className="text-center">
                      <div className="text-emerald-300 text-sm sm:text-base font-bold">
                        🏅
                      </div>
                      <div className="text-white/70 text-xs">جایزه</div>
                    </div>
                  </div>

                  {/* CTA Button - Compact */}
                  <button className="group/btn w-full bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white font-bold rounded-md sm:rounded-lg py-1 sm:py-1.5 text-xs sm:text-sm transition-all duration-200 hover:scale-[1.02] hover:shadow-md hover:shadow-emerald-500/20 flex items-center justify-center gap-1">
                    <span>مشاهده جدول رده‌بندی</span>
                    <span className="transform group-hover/btn:translate-x-0.5 transition-transform duration-200">
                      →
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Live Stats - Very Compact */}
          <div className="text-center mt-3 sm:mt-4 px-4">
            <div className="inline-flex items-center gap-2 sm:gap-3 bg-slate-900/80 backdrop-blur-lg rounded-full px-2.5 sm:px-3 py-1 sm:py-1.5 border border-teal-500/30 group hover:border-emerald-500/30 transition-all duration-200">
              <div className="flex items-center gap-0.5 sm:gap-1">
                <div className="relative">
                  <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-teal-400 rounded-full animate-ping absolute"></div>
                  <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-teal-400 rounded-full relative"></div>
                </div>
                <span className="text-xs text-white">
                  <span className="font-bold">۲</span> رویداد فعال
                </span>
              </div>
              <div className="w-px h-2 sm:h-3 bg-gradient-to-b from-teal-500/30 to-emerald-500/30"></div>
              <div className="flex items-center gap-0.5 sm:gap-1">
                <div className="relative">
                  <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-emerald-400 rounded-full animate-ping absolute animation-delay-200"></div>
                  <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-emerald-400 rounded-full relative"></div>
                </div>
                <span className="text-xs text-white">
                  <span className="font-bold">۴۵۰+</span> شرکت‌کننده
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-950 to-black flex flex-col items-center justify-center relative overflow-hidden">
        {/* Background subtle particles */}
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-[1px] h-[1px] bg-white rounded-full"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animation: `pulse-particle ${1 + Math.random() * 2}s ease-in-out infinite`,
                animationDelay: `${i * 0.1}s`,
                opacity: Math.random() * 0.3 + 0.1,
              }}
            />
          ))}
        </div>

        {/* Geometric grid background */}
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="grid"
                width="50"
                height="50"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="25" cy="25" r="0.5" fill="white" opacity="0.3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Main content */}
        <div className="relative z-20 text-center space-y-16 px-4 max-w-xl mx-auto">
          {/* Logo & Brand Section */}
          <div className="relative">
            {/* Animated center orb */}
            <div className="relative w-32 h-32 mx-auto mb-10">
              {/* Glowing aura */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-blue-600/15 to-purple-500/10 rounded-full blur-2xl animate-pulse-aura" />

              {/* Outer rotating ring */}
              <div className="absolute inset-0 border border-transparent border-t-cyan-400/60 border-r-blue-500/50 rounded-full animate-spin-12s" />

              {/* Middle ring */}
              <div className="absolute inset-4 border border-transparent border-b-purple-400/50 border-l-cyan-300/40 rounded-full animate-spin-8s-reverse" />

              {/* Inner ring */}
              <div className="absolute inset-8 border border-transparent border-t-blue-400/40 border-l-purple-300/30 rounded-full animate-spin-5s" />

              {/* Core sphere */}
              <div className="absolute inset-12 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-full animate-soft-pulse">
                <div className="absolute inset-3 bg-gradient-to-br from-white/20 via-transparent to-white/10 rounded-full blur-sm" />

                {/* Logo text */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xl font-bold bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent">
                    IR
                  </span>
                </div>
              </div>

              {/* Orbiting particles */}
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1.5 h-1.5 bg-gradient-to-br from-cyan-300 to-blue-400 rounded-full animate-orbit"
                  style={{
                    top: `${Math.sin((i * Math.PI) / 4) * 56 + 50}%`,
                    left: `${Math.cos((i * Math.PI) / 4) * 56 + 50}%`,
                    animationDelay: `${i * 0.2}s`,
                    animationDuration: `${2.5 + i * 0.3}s`,
                  }}
                />
              ))}
            </div>

            {/* Brand name */}
            <div className="space-y-6">
              <h1 className="text-5xl font-light tracking-wider text-white relative">
                ICYRAN
                <span className="text-cyan-400 animate-soft-blink absolute -top-1 -right-4">
                  .
                </span>
                {/* Text glow effect */}
                <div className="absolute inset-0 text-5xl font-light tracking-wider text-cyan-400/15 blur-sm -z-10">
                  ICYRAN
                </div>
              </h1>

              {/* Persian subtitle */}
              <div className="relative">
                <p className="text-lg text-gray-300 font-light tracking-wider mb-2">
                  آیسیران قدرت مند در توسعه
                </p>
                <div className="w-40 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent mx-auto">
                  <div className="w-20 h-px bg-gradient-to-r from-cyan-300 via-white to-cyan-300 animate-shimmer mx-auto" />
                </div>
              </div>
            </div>
          </div>

          {/* Progress System - Simplified */}
          <div className="space-y-10 w-full">
            {/* Loading status */}
            <div className="space-y-8">
              <div className="relative">
                <p className="text-xl text-gray-300 font-light tracking-wider">
                  در حال راه‌اندازی سیستم
                  <span className="text-cyan-400 animate-bounce-dots inline-block">
                    <span className="animate-delay-0">.</span>
                    <span className="animate-delay-150">.</span>
                    <span className="animate-delay-300">.</span>
                  </span>
                </p>
              </div>

              {/* Main Progress Bar - Clean */}
              <div className="space-y-6">
                {/* Percentage display */}
                <div className="text-center">
                  <div
                    className="text-5xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent animate-percentage-glow mb-2"
                    id="progress-percentage"
                  >
                    0%
                  </div>
                </div>

                {/* Progress bar container */}
                <div className="relative">
                  {/* Background track */}
                  <div className="h-3 bg-gray-800/30 rounded-full overflow-hidden backdrop-blur-sm border border-gray-700/20 relative">
                    {/* Animated background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-900/20 via-gray-800/10 to-gray-900/20 animate-shimmer-bg" />

                    {/* Progress fill with smooth animation */}
                    <div
                      className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 transition-all duration-300 ease-out"
                      id="progress-bar-fill"
                      style={{ width: "0%" }}
                    >
                      {/* Shine effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer-bar" />
                    </div>

                    {/* Progress head - cleaner */}
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full shadow-lg shadow-cyan-400/40 transition-all duration-300 ease-out"
                      id="progress-head"
                      style={{ left: "0%", transform: "translate(-50%, -50%)" }}
                    >
                      <div className="absolute inset-1 bg-gradient-to-br from-cyan-300 to-blue-400 rounded-full animate-ping-core" />
                    </div>
                  </div>

                  {/* Simple progress labels */}
                  <div className="flex justify-between mt-4 text-sm text-gray-400">
                    <span>شروع</span>
                    <span>پردازش</span>
                    <span>آماده</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Corner accents - minimal */}
        <div className="absolute top-8 left-8 w-8 h-8 border-t border-l border-cyan-400/20" />
        <div className="absolute top-8 right-8 w-8 h-8 border-t border-r border-blue-400/20" />
        <div className="absolute bottom-8 left-8 w-8 h-8 border-b border-l border-purple-400/20" />
        <div className="absolute bottom-8 right-8 w-8 h-8 border-b border-r border-cyan-400/20" />

        {/* Progress animation script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
          (function() {
            let progress = 0;
            const totalTime = 3500; // 3.5 seconds total
            const intervalTime = 20; // Update every 20ms
            const totalSteps = totalTime / intervalTime;
            let currentStep = 0;
            
            const progressBar = document.getElementById('progress-bar-fill');
            const progressHead = document.getElementById('progress-head');
            const progressPercentage = document.getElementById('progress-percentage');
            
            function easeOutCubic(t) {
              return 1 - Math.pow(1 - t, 3);
            }
            
            function updateProgress() {
              if (currentStep <= totalSteps) {
                const t = currentStep / totalSteps;
                const easedT = easeOutCubic(t);
                progress = Math.min(100, easedT * 100);
                
                progressBar.style.width = progress + '%';
                progressHead.style.left = progress + '%';
                progressPercentage.textContent = Math.round(progress) + '%';
                
                // Color transition based on progress
                if (progress >= 90) {
                  progressPercentage.className = "text-5xl font-bold bg-gradient-to-r from-green-300 via-emerald-300 to-green-400 bg-clip-text text-transparent animate-percentage-glow mb-2";
                } else if (progress >= 70) {
                  progressPercentage.className = "text-5xl font-bold bg-gradient-to-r from-blue-300 via-cyan-300 to-blue-400 bg-clip-text text-transparent animate-percentage-glow mb-2";
                }
                
                currentStep++;
                setTimeout(updateProgress, intervalTime);
              } else {
                // Animation complete
                progressPercentage.innerHTML = '<span class="text-green-400">100%</span>';
                progressPercentage.className = "text-5xl font-bold text-green-400 animate-complete-pulse mb-2";
                
                // Add completion effect
                progressBar.style.background = 'linear-gradient(to right, #10b981, #34d399, #10b981)';
              }
            }
            
            // Start animation
            setTimeout(updateProgress, 300);
          })();
        `,
          }}
        />

        <style jsx>{`
          @keyframes spin-12s {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }

          @keyframes spin-8s-reverse {
            from {
              transform: rotate(360deg);
            }
            to {
              transform: rotate(0deg);
            }
          }

          @keyframes spin-5s {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }

          @keyframes pulse-aura {
            0%,
            100% {
              opacity: 0.15;
              filter: blur(32px) brightness(1);
            }
            50% {
              opacity: 0.25;
              filter: blur(40px) brightness(1.2);
            }
          }

          @keyframes soft-pulse {
            0%,
            100% {
              transform: scale(1);
              opacity: 1;
            }
            50% {
              transform: scale(1.02);
              opacity: 0.95;
            }
          }

          @keyframes orbit {
            0% {
              transform: translate(-50%, -50%) rotate(0deg) translateX(44px)
                rotate(0deg);
            }
            100% {
              transform: translate(-50%, -50%) rotate(360deg) translateX(44px)
                rotate(-360deg);
            }
          }

          @keyframes soft-blink {
            0%,
            100% {
              opacity: 1;
            }
            50% {
              opacity: 0.3;
            }
          }

          @keyframes bounce-dots {
            0%,
            60%,
            100% {
              transform: translateY(0);
            }
            30% {
              transform: translateY(-3px);
            }
          }

          @keyframes shimmer {
            0% {
              transform: translateX(-100%);
            }
            100% {
              transform: translateX(100%);
            }
          }

          @keyframes shimmer-bg {
            0% {
              background-position: -800px 0;
            }
            100% {
              background-position: 800px 0;
            }
          }

          @keyframes shimmer-bar {
            0% {
              transform: translateX(-100%) skewX(-15deg);
            }
            100% {
              transform: translateX(200%) skewX(-15deg);
            }
          }

          @keyframes percentage-glow {
            0%,
            100% {
              filter: brightness(1) drop-shadow(0 0 3px rgba(6, 182, 212, 0.2));
            }
            50% {
              filter: brightness(1.1)
                drop-shadow(0 0 10px rgba(6, 182, 212, 0.3));
            }
          }

          @keyframes ping-core {
            0% {
              transform: scale(1);
              opacity: 0.7;
            }
            100% {
              transform: scale(2);
              opacity: 0;
            }
          }

          @keyframes pulse-particle {
            0%,
            100% {
              opacity: 0.1;
              transform: scale(1);
            }
            50% {
              opacity: 0.3;
              transform: scale(1.3);
            }
          }

          @keyframes complete-pulse {
            0%,
            100% {
              transform: scale(1);
            }
            50% {
              transform: scale(1.03);
            }
          }

          .animate-spin-12s {
            animation: spin-12s 12s linear infinite;
          }

          .animate-spin-8s-reverse {
            animation: spin-8s-reverse 8s linear infinite;
          }

          .animate-spin-5s {
            animation: spin-5s 5s linear infinite;
          }

          .animate-pulse-aura {
            animation: pulse-aura 2.5s ease-in-out infinite;
          }

          .animate-soft-pulse {
            animation: soft-pulse 1.8s ease-in-out infinite;
          }

          .animate-orbit {
            animation: orbit linear infinite;
          }

          .animate-soft-blink {
            animation: soft-blink 1.5s ease-in-out infinite;
          }

          .animate-bounce-dots {
            display: inline-block;
          }

          .animate-delay-0 {
            animation: bounce-dots 1.4s infinite;
          }

          .animate-delay-150 {
            animation: bounce-dots 1.4s infinite 0.15s;
          }

          .animate-delay-300 {
            animation: bounce-dots 1.4s infinite 0.3s;
          }

          .animate-shimmer {
            animation: shimmer 1.8s ease-in-out infinite;
          }

          .animate-shimmer-bg {
            animation: shimmer-bg 6s linear infinite;
            background-size: 800px 100%;
          }

          .animate-shimmer-bar {
            animation: shimmer-bar 1.2s ease-in-out infinite;
          }

          .animate-percentage-glow {
            animation: percentage-glow 1.8s ease-in-out infinite;
          }

          .animate-ping-core {
            animation: ping-core 1.2s cubic-bezier(0, 0, 0.2, 1) infinite;
          }

          .animate-complete-pulse {
            animation: complete-pulse 0.4s ease-in-out 3;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950"
      dir="rtl"
    >
      <div className="relative z-20 overflow-hidden bg-gradient-to-r from-sky-900 via-cyan-800 to-sky-900">
        {/* Animated wave overlay */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(56,189,248,0.3)_25%,rgba(14,165,233,0.5)_50%,rgba(56,189,248,0.3)_75%,transparent_100%)] bg-[length:200%_100%] animate-[shimmer_3s_linear_infinite]"></div>
        </div>
        {/* Wave decoration */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-60"></div>
        <div className="max-w-7xl mx-auto px-4 py-2.5 sm:py-3">
          <div className="flex items-center justify-center gap-2 sm:gap-3 text-white">
            {/* Wave icon */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-300 animate-pulse" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.66 8L12 2.35 6.34 8A8.02 8.02 0 004 13.64c0 2 .78 4.11 2.34 5.67a7.99 7.99 0 0011.32 0c1.56-1.56 2.34-3.67 2.34-5.67C20 11.16 19.22 9.05 17.66 8zM6 14c.01-2 .62-3.27 1.76-4.4L12 5.27l4.24 4.38C17.38 10.77 17.99 12 18 14H6z"/>
              </svg>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap justify-center">
              <span className="font-black text-sm sm:text-base md:text-lg tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-white">
                {"خلیج همیشه فارس"}
              </span>
              <span className="text-cyan-200 text-lg sm:text-xl">
                {"🌊"}
              </span>
            </div>
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-300 animate-pulse" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.66 8L12 2.35 6.34 8A8.02 8.02 0 004 13.64c0 2 .78 4.11 2.34 5.67a7.99 7.99 0 0011.32 0c1.56-1.56 2.34-3.67 2.34-5.67C20 11.16 19.22 9.05 17.66 8zM6 14c.01-2 .62-3.27 1.76-4.4L12 5.27l4.24 4.38C17.38 10.77 17.99 12 18 14H6z"/>
            </svg>
          </div>
        </div>
      </div>

      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[#1e3a5a]"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/10 to-cyan-400/5 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-slate-500/5 to-blue-600/10 rounded-full blur-3xl animate-float-slow animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-gradient-to-br from-cyan-400/5 to-blue-300/10 rounded-full blur-3xl animate-float-medium animation-delay-1000"></div>
        <div className="absolute top-10 right-10 w-48 h-48 bg-cyan-400/10 rounded-full blur-2xl animate-pulse animation-delay-500"></div>
        <div className="absolute bottom-10 left-10 w-56 h-56 bg-blue-400/10 rounded-full blur-2xl animate-pulse"></div>

        <div className="absolute top-20 left-20 text-4xl opacity-20 animate-float">
          ❄️
        </div>
        <div className="absolute top-40 right-40 text-3xl opacity-20 animate-float animation-delay-500">
          💎
        </div>
        <div className="absolute bottom-40 left-40 text-3xl opacity-20 animate-float animation-delay-1000">
          ⚡
        </div>
        <div className="absolute bottom-20 right-20 text-2xl opacity-20 animate-float">
          ✨
        </div>
        <div className="absolute top-60 left-60 text-2xl opacity-20 animate-float">
          💫
        </div>
        <div className="absolute bottom-60 right-60 text-2xl opacity-20 animate-float animation-delay-1000">
          🌟
        </div>
      </div>

      <header className="relative z-10 bg-slate-900/70 backdrop-blur-xl border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 via-blue-400 to-sky-400 rounded-xl flex items-center justify-center relative shadow-lg shadow-cyan-500/50 overflow-hidden">
                <img
                  src={LOGO_URL || "/placeholder.svg"}
                  alt="IC"
                  className="w-full h-full object-cover"
                />
                <div className="absolute -top-1 -right-1 text-xs">❄️</div>
              </div>
              <div>
                <div className="text-2xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-sky-300 bg-clip-text text-transparent">
                  ICYRAN
                </div>
                <div className="text-sm text-slate-300">
                  آکادمی یخی برنامه‌نویسی
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg shadow-cyan-500/50">
                <User className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-8">
        {isWatchingVideo
          ? renderVideoPlayer()
          : activeFeature
            ? renderFeatureContent()
            : activeTab === "home"
              ? renderHome()
              : activeTab === "courses"
                ? selectedCourse
                  ? renderCourseDetail()
                  : selectedCategory
                    ? renderCourseList()
                    : renderCourseCategories()
                : activeTab === "profile"
                  ? renderProfile()
                  : activeTab === "competition"
                    ? renderCompetition()
                    : null}
      </main>
      <footer className="fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-t from-slate-900 via-gray-800 to-slate-900 backdrop-blur-2xl border-t border-blue-400">
        {/* Bright blue icy effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-500/30 via-cyan-400/20 to-blue-500/30 pointer-events-none mix-blend-overlay"></div>

        {/* Bright blue particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(25)].map((_, i) => (
            <div
              key={i}
              className="absolute w-[3px] h-[3px] bg-gradient-to-b from-blue-300 to-cyan-200 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                animation: `bright-float ${1 + Math.random() * 1}s ease-in-out ${Math.random() * 0.3}s infinite`,
              }}
            ></div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-3 relative">
          <div className="flex justify-around items-center relative py-1.5">
            {[
              {
                id: "home",
                label: "خانه",
                icon: (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                    />
                  </svg>
                ),
              },
              {
                id: "courses",
                label: "دوره‌ها",
                icon: (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                ),
              },
              {
                id: "competition",
                label: "رقابت",
                icon: (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M9.497 14.25H8.673m6.331 0h1.496m-6.331 0l-.001.086m6.331-8.543a48.297 48.297 0 00-6.331 0m6.331 0V8.829m0 0l.001-.129m6.331 0a48.44 48.44 0 011.497 4.258"
                    />
                  </svg>
                ),
              },
              {
                id: "profile",
                label: "پروفایل",
                icon: (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                ),
                premium: true,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setActiveFeature(null);
                  setIsWatchingVideo(false);
                  setSelectedCategory(null);
                  setSelectedCourse(null);
                }}
                className={`
                  relative flex flex-col items-center gap-0.5 px-2 py-2 font-medium
                  transition-all duration-300 ease-out flex-1 max-w-[25%]
                  group touch-manipulation select-none
                  ${
                    activeTab === tab.id && !activeFeature && !isWatchingVideo
                      ? "text-blue-100"
                      : "text-gray-300 hover:text-blue-50"
                  }
                `}
              >
                {/* Bright blue active effect */}
                {activeTab === tab.id && !activeFeature && !isWatchingVideo && (
                  <div className="absolute inset-0 bg-gradient-to-b from-blue-500/40 via-cyan-400/30 to-transparent rounded-lg -mx-1">
                    <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-4 h-1.5 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full blur-sm"></div>
                  </div>
                )}

                <div className="relative">
                  {/* Bright blue glow */}
                  <div
                    className={`
                    absolute inset-0 rounded-full transition-all duration-200
                    ${
                      activeTab === tab.id && !activeFeature && !isWatchingVideo
                        ? "bg-gradient-to-r from-blue-400/50 to-cyan-400/50 blur-xl scale-110"
                        : "group-hover:bg-gradient-to-r group-hover:from-blue-400/35 group-hover:to-cyan-400/35 group-hover:blur-xl group-hover:scale-110"
                    }
                  `}
                  ></div>


                  {/* Main icon with bright blue effect */}
                  <div
                    className={`
                    relative transition-all duration-200
                    ${
                      activeTab === tab.id && !activeFeature && !isWatchingVideo
                        ? "scale-110 text-blue-200 drop-shadow-[0_0_20px_rgba(96,165,250,0.8)]"
                        : "text-gray-300 group-hover:scale-105 group-hover:text-blue-100 group-hover:drop-shadow-[0_0_15px_rgba(96,165,250,0.6)]"
                    }
                  `}
                  >
                    {tab.icon}

                    {/* Bright blue premium badge */}
                    {tab.premium && (
                      <div className="absolute -top-1 -right-1">
                        <div className="relative w-3 h-3">
                          <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full shadow-xl shadow-blue-500/70 animate-bright-pulse"></div>
                          <div className="absolute inset-[1px] bg-gradient-to-br from-blue-300 to-cyan-400 rounded-full"></div>
                          <div className="absolute inset-[2px] bg-gradient-to-br from-blue-200 to-cyan-300 rounded-full"></div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Bright blue sparkle effect */}
                  <div className="absolute -inset-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute -top-0.5 -left-0.5 w-2 h-2 bg-blue-400/80 rotate-45 rounded-sm"></div>
                    <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-blue-400/80 rotate-45 rounded-sm"></div>
                  </div>
                </div>

                {/* Bright blue text */}
                <span
                  className={`
                  text-xs font-bold transition-all duration-200 relative
                  ${
                    activeTab === tab.id && !activeFeature && !isWatchingVideo
                      ? "text-transparent bg-clip-text bg-gradient-to-r from-blue-100 to-cyan-100 opacity-100"
                      : "text-gray-300 opacity-90 group-hover:opacity-100 group-hover:text-blue-50"
                  }
                `}
                >
                  {tab.label}
                </span>

                {/* Bright blue border */}
                <div
                  className={`
                  absolute inset-0 rounded-lg border border-transparent transition-all duration-200 -mx-1
                  ${
                    activeTab === tab.id && !activeFeature && !isWatchingVideo
                      ? "border-blue-400/60 shadow-[inset_0_0_30px_rgba(96,165,250,0.4)]"
                      : "group-hover:border-blue-400/50"
                  }
                `}
                ></div>

                {/* Blue light effect */}
                <div className="absolute inset-0 overflow-hidden rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -mx-1">
                  <div className="absolute inset-0 bg-gradient-to-b from-blue-400/30 via-transparent to-transparent animate-blue-light"></div>
                </div>
              </button>
            ))}
          </div>

          {/* Bright blue line */}
          <div className="h-1 bg-gradient-to-r from-transparent via-blue-400/80 to-transparent shadow-[0_0_15px_rgba(96,165,250,0.5)]"></div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes bright-float {
          0%, 100% {
            transform: translateY(0) translateX(0) scale(1);
            opacity: 0;
          }
          50% {
            transform: translateY(-8px) translateX(2px) scale(1.8);
            opacity: 1;
          }
        }

        @keyframes blue-light {
          0% {
            transform: translateY(100%);
            opacity: 0;
          }
          15% {
            opacity: 0.5;
          }
          100% {
            transform: translateY(-100%);
            opacity: 0;
          }
        }

        @keyframes bright-pulse {
          0%, 100% {
            opacity: 0.8;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.15);
          }
        }

        .touch-manipulation {
          touch-action: manipulation;
          -webkit-tap-highlight-color: transparent;
        }

        .select-none {
          user-select: none;
          -webkit-user-select: none;
        }

        .animate-blue-light {
          animation: blue-light 2s ease-in-out infinite;
        }

        .animate-bright-pulse {
          animation: bright-pulse 1.2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}


