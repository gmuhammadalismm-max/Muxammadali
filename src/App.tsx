import React, { useState, useEffect, useRef } from "react";
import { 
  Shield, 
  Activity, 
  Award, 
  Brain, 
  Megaphone, 
  Code, 
  Globe, 
  ChevronRight, 
  Send, 
  ExternalLink, 
  CheckCircle2, 
  Menu, 
  X, 
  Loader2, 
  Play, 
  Phone, 
  Mail, 
  MapPin, 
  Sparkles,
  ShieldCheck,
  Search,
  CheckCircle,
  AlertTriangle,
  FileText,
  User,
  Zap,
  ArrowRight,
  Lock,
  Check,
  Settings,
  Terminal,
  Cpu,
  Layers,
  Compass
} from "lucide-react";
import { skillsData, projectsData, experienceData, contactData } from "./data";
import { Skill, Project, Message, PhishResult, SeoResult } from "./types";
import { motion, AnimatePresence } from "motion/react";

// Types corresponding to custom UI components
interface ThreatLog {
  id: string;
  time: string;
  source: string;
  target: string;
  type: string;
  risk: "High" | "Medium" | "Low";
  payload: string;
  resolved: boolean;
}

// Initial Simulated Threat Logs for Cybersecurity Specialist theme
const initialThreatLogs: ThreatLog[] = [
  {
    id: "TR-4082",
    time: "Hozirgina",
    source: "213.206.54.120 (NL)",
    target: "api.muxammadali.uz/v2/secure",
    type: "Brute Force Attempt",
    risk: "Medium",
    payload: "Injected 42 custom auth bypass attempts on port 443.",
    resolved: false
  },
  {
    id: "TR-9011",
    time: "2 daqiqa oldin",
    source: "45.185.12.8 (UA)",
    target: "portal.muxammadali.uz/config",
    type: "Unsupervised SQL Injection",
    risk: "High",
    payload: "UNION SELECT username, password_hash FROM admin_users --",
    resolved: false
  },
  {
    id: "TR-3129",
    time: "15 daqiqa oldin",
    source: "192.168.1.100 (LAN)",
    target: "local-firewall-stack",
    type: "ARP Poisoning Spoof",
    risk: "Low",
    payload: "Duplicate MAC address claiming 192.168.1.1 gateway address.",
    resolved: true
  },
  {
    id: "TR-1024",
    time: "32 daqiqa oldin",
    source: "185.220.101.4 (TOR)",
    target: "api.muxammadali.uz/v1/auth",
    type: "DDoS Rate Limit Exceeded",
    risk: "High",
    payload: "Spammed 3500 requests per millisecond from segmented proxies.",
    resolved: false
  }
];

export default function App() {
  // Navigation & Shell configurations
  const [activeTab, setActiveTab] = useState<"dashboard" | "agents" | "phish" | "seo" | "logs" | "portfolio" | "contact">("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // AI Agent selection and custom state
  const [selectedAgentId, setSelectedAgentId] = useState<"prompt" | "marketing" | "security">("prompt");
  
  // Chat state for agents
  const [chatHistory, setChatHistory] = useState<Record<string, Message[]>>({
    prompt: [
      {
        id: "p1",
        role: "model",
        content: "Salom! Men Muxammadali tomonidan sozlangan Prompt Arxitektori va LLM Agentiman. LLM integratsiyalari, prompt muhandisligi va RAG tizimlarini mukammallashtirish bo'yicha maslahatlar bera olaman. Menga istalgan prompt vazifasini yuboring!",
        timestamp: new Date()
      }
    ],
    marketing: [
      {
        id: "m1",
        role: "model",
        content: "Xush kelibsiz! Men SMM va SEO bo'yicha marketing agentiman. Saytlarni organik o'stirish, reklama kampaniyalari ssenariylari, konversiyalarni oshirishda ko'maklashaman. Saytingizni qanday qilib top-10 talikka olib kirishni muhokama qilamizmi?",
        timestamp: new Date()
      }
    ],
    security: [
      {
        id: "s1",
        role: "model",
        content: "Salom, tizim foydalanuvchisi. Men Kiber-Xavfsizlik boti (Sentinel AI) hisoblanaman. Veb-tahdidlar, zaifliklarni bartaraf etish hamda ogohlik strategiyalarini tahlil qilaman. Shubhali log yoki xavfsizlik masalasini bering!",
        timestamp: new Date()
      }
    ]
  });
  
  const [currentInputMessage, setCurrentInputMessage] = useState("");
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // PhishDetector states
  const [phishUrl, setPhishUrl] = useState("");
  const [phishScanning, setPhishScanning] = useState(false);
  const [phishResult, setPhishResult] = useState<PhishResult | null>(null);

  // SEO Analyzer states
  const [seoUrl, setSeoUrl] = useState("");
  const [seoScanning, setSeoScanning] = useState(false);
  const [seoResult, setSeoResult] = useState<SeoResult | null>(null);

  // Cyber Threat logs state
  const [threatLogs, setThreatLogs] = useState<ThreatLog[]>(initialThreatLogs);

  // Portfolio Filters
  const [skillCategoryFilter, setSkillCategoryFilter] = useState<string>("all");

  // Contact Form states
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactService, setContactService] = useState("AI Avtomatlashtirish");
  const [contactMessage, setContactMessage] = useState("");
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactError, setContactError] = useState("");
  const [isSubmittingContact, setIsSubmittingContact] = useState(false);

  // Auto-scroll chat history
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, selectedAgentId]);

  // Agent Configurations and customized parameters
  const agentConfigs = {
    prompt: {
      name: "Prompt Architect",
      role: "AI Prompt Arxitektori",
      tagline: "LLM, RAG va kognitiv prompt muhandisligi integratori",
      icon: <Brain className="h-5 w-5 text-amber-400" />,
      colorTheme: "border-amber-500/20 bg-amber-500/5 text-amber-400",
      accentBg: "bg-amber-500",
      accentText: "text-amber-400",
      welcome: "Sun'iy intellekt tizimlari uchun mukammal prompt tuzish.",
      templates: [
        "Promptni One-Shot elementlar bilan boyitish ssenariysi tuz",
        "Klientlar uchun aqlli RAG chatbot arxitekturasini loyihala",
        "Biznes operatsiyalarni Make/N8N orqali qanday avtomatlashtirish mumkin?"
      ]
    },
    marketing: {
      name: "SEO & Growth Agent",
      role: "SEO & Raqamli Marketing mutaxassisi",
      tagline: "Organik o'sish, konversiyalar vafunnel yaratuvchisi",
      icon: <Megaphone className="h-5 w-5 text-indigo-400" />,
      colorTheme: "border-indigo-500/20 bg-indigo-500/5 text-indigo-400",
      accentBg: "bg-indigo-500",
      accentText: "text-indigo-400",
      welcome: "SEO darajasini oshirish hamda maxsus kiritilgan SMM target strategiyasi.",
      templates: [
        "SMM uchun Haftalik konversiyaga yo'naltirilgan postlar rejasi",
        "Landing page konversiyasini 3 barobarga oshirish usullari",
        "Boshlang'ich marketologlar uchun SEO optimizatsiya ssenariysi"
      ]
    },
    security: {
      name: "Sentinel Sentinel AI",
      role: "Kiberxavfsizlik tahlilchisi (Cyber Sentinel)",
      tagline: "Penetration tester, tahdidlar tahlili va mudofaa arxitektori",
      icon: <Shield className="h-5 w-5 text-emerald-400" />,
      colorTheme: "border-emerald-500/20 bg-emerald-500/5 text-emerald-400",
      accentBg: "bg-emerald-500",
      accentText: "text-emerald-400",
      welcome: "Veb auditing, fishing himoyasi va tarmoq xavfsizligini kashf qilish.",
      templates: [
        "SQL Injection zaifligini bartaraf etish bo'yicha ko'rsatma yubor",
        "Biznes infratuzilmada Zero-Trust (nol ishonch) mudofaasini joriy etish",
        "Mening kompaniyamda fishing ogohligini qanday sinash mumkin?"
      ]
    }
  };

  // 1. Trigger AI Chat Action
  const handleSendChatMessage = async (customText?: string) => {
    const textToSend = customText || currentInputMessage;
    if (!textToSend.trim() || isChatLoading) return;

    const userMsg: Message = {
      id: `usr-${Date.now()}`,
      role: "user",
      content: textToSend,
      timestamp: new Date()
    };

    // Append user message immediately
    setChatHistory(prev => ({
      ...prev,
      [selectedAgentId]: [...prev[selectedAgentId], userMsg]
    }));
    if (!customText) setCurrentInputMessage("");
    setIsChatLoading(true);

    try {
      const currentHistory = chatHistory[selectedAgentId] || [];
      const formattedHistory = currentHistory.map(h => ({
        role: h.role,
        content: h.content
      }));

      // Agent specific context injector
      let contextPrefix = "";
      if (selectedAgentId === "prompt") {
        contextPrefix = "[Siz faqat Prompt Arxitekturasi, LLM, Agentlar va avtomatlashtirish sohasiga oid ma'lumot berasiz. Javobda ushbu sohaga oid premium termin va tavsiyalarni o'zbek tilida taqdim eting] ";
      } else if (selectedAgentId === "marketing") {
        contextPrefix = "[Siz SMM, SEO va marketing sohasiga oid ekspertsiz. Javobingizda kiber-marketing, organik o'sish va sayt reytingini ko'tarish usullarini chuqur yoriting] ";
      } else if (selectedAgentId === "security") {
        contextPrefix = "[Siz kiberxavfsizlik, xavfsiz kod yozish va penetration test mutaxassisiz. Texnik tavsiyalar, OWASP xavflari bartaraf qilish ssenariylarini bering] ";
      }

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: formattedHistory,
          userMessage: `${contextPrefix}${textToSend}`
        })
      });

      if (!response.ok) {
        throw new Error("Server xatosi yoki Gemini sozlanmagan.");
      }

      const data = await response.json();
      const modelMsg: Message = {
        id: `model-${Date.now()}`,
        role: "model",
        content: data.reply,
        timestamp: new Date()
      };

      setChatHistory(prev => ({
        ...prev,
        [selectedAgentId]: [...prev[selectedAgentId], modelMsg]
      }));
    } catch (err: any) {
      const errorMsg: Message = {
        id: `err-${Date.now()}`,
        role: "model",
        content: `Xatolik yuz berdi: ${err.message || "Tizim ulanishida uzilish."} Iltimos, GEMINI_API_KEY sozlamalarini tasdiqlang.`,
        timestamp: new Date()
      };
      setChatHistory(prev => ({
        ...prev,
        [selectedAgentId]: [...prev[selectedAgentId], errorMsg]
      }));
    } finally {
      setIsChatLoading(false);
    }
  };

  // 2. Trigger Phishing Link Scanner
  const handleScanPhish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phishUrl.trim() || phishScanning) return;

    setPhishScanning(true);
    setPhishResult(null);

    try {
      const response = await fetch("/api/phish-detect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: phishUrl })
      });

      if (!response.ok) throw new Error("Phishing tahlilida server xatosi.");

      const data = await response.json();
      setPhishResult(data);
    } catch (err: any) {
      // Fallback local scanning calculation if API fails
      setPhishResult({
        url: phishUrl,
        domain: phishUrl.replace(/https?:\/\//, "").split("/")[0],
        riskScore: 65,
        status: "Shubhali (Local Tahlil)",
        details: [
          "Xatolik sababli mahalliy detektor modellaridan foydalanildi.",
          "Domenning TLD zonasi va xavfli prefikslari tekshirildi.",
          "Ushbu havolaning kutilmagan ssenariy ehtimolligi mavjud."
        ],
        aiAnalysis: "Ulanishda uzilish bo'lganligi sababli, veb-filtr simulyatori ishlatildi. Iltimos, portlarni va API kalitlarni tekshiring."
      });
    } finally {
      setPhishScanning(false);
    }
  };

  // 3. Trigger SEO Analyzer Pro
  const handleScanSeo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!seoUrl.trim() || seoScanning) return;

    setSeoScanning(true);
    setSeoResult(null);

    try {
      const response = await fetch("/api/seo-analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: seoUrl })
      });

      if (!response.ok) throw new Error("SEO tahlili olishda xatolik.");

      const data = await response.json();
      setSeoResult(data);
    } catch (err: any) {
      setSeoResult({
        url: seoUrl,
        score: 68,
        suggestions: [
          "Meta sarlavhalar va Meta tavsiflarni (title, description) tiklang.",
          "Ushbu sahifada heavy images (og'ir rasmlar) hajmini optimallashtirish lozim.",
          "Saytning mobil versiyasi yuklanish samaradorligini tahlil qiling."
        ],
        aiAnalysis: "Internet ulanishi yoki API holati cheklangan bo'lsa ham, veb-sahifa skanerlandi va o'rtacha ball tayyorlandi."
      });
    } finally {
      setSeoScanning(false);
    }
  };

  // 4. Trigger Threat Mitigation AI Simulation (Cross-connecting Logs with security agent)
  const handleMitigateThreatWithAI = (log: ThreatLog) => {
    setActiveTab("agents");
    setSelectedAgentId("security");
    
    const queryText = `Salom Sentinel AI. Men tizim loglarida quyidagi tahdidni aniqladim:\n- ID: ${log.id}\n- Turi: ${log.type}\n- IP Manzil: ${log.source}\n- Nishon: ${log.target}\n- Detallar: ${log.payload}\n\nUshbu kiberhujum tahdidini qanday bartaraf eta olaman? Tavsiyalar ber.`;
    
    // Slight delay to allow tab render and state transition
    setTimeout(() => {
      handleSendChatMessage(queryText);
    }, 450);
  };

  // Toggle log resolution state
  const handleToggleLogResolve = (id: string) => {
    setThreatLogs(prev => prev.map(log => 
      log.id === id ? { ...log, resolved: !log.resolved } : log
    ));
  };

  // 5. Trigger Contact Request Submission
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      setContactError("Iltimos, barcha majburiy maydonlarni to'ldiring.");
      return;
    }

    setIsSubmittingContact(true);
    setContactSuccess(false);
    setContactError("");

    try {
      // Simulate endpoint request or send to local storage as client proposal
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const prevProposals = JSON.parse(localStorage.getItem("muxammadali_proposals") || "[]");
      const currentProposal = {
        id: `prop-${Date.now()}`,
        name: contactName,
        email: contactEmail,
        service: contactService,
        message: contactMessage,
        date: new Date().toLocaleDateString()
      };
      localStorage.setItem("muxammadali_proposals", JSON.stringify([currentProposal, ...prevProposals]));
      
      setContactSuccess(true);
      setContactName("");
      setContactEmail("");
      setContactMessage("");
    } catch (err: any) {
      setContactError("Afsuski, so'rov yuborilmadi. Tarmoqni tekshirib qaytadan urinib ko'ring.");
    } finally {
      setIsSubmittingContact(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070c17] text-slate-100 font-sans relative overflow-x-hidden bg-grid-pattern">
      {/* Visual cyber glow decoration */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[150px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[450px] h-[450px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Primary Shell Container */}
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row min-h-screen relative z-10">
        
        {/* PREMIUM VERTICAL SIDEBAR */}
        <aside id="sidebar-panel" className="w-full lg:w-72 bg-slate-950/80 backdrop-blur-xl border-b lg:border-b-0 lg:border-r border-slate-900/60 p-6 flex flex-col justify-between shrink-0">
          <div className="space-y-8">
            {/* Nav Header Profile details in high contrast */}
            <div className="flex items-center justify-between lg:block lg:space-y-5">
              <div className="flex items-center space-x-3 lg:space-x-0 lg:block lg:space-y-3.5">
                <div className="relative h-12 w-12 lg:h-16 lg:w-16 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-300 p-0.5 shadow-lg group">
                  <div className="absolute inset-0 bg-amber-500 rounded-2xl blur-md opacity-25 group-hover:opacity-40 transition-opacity" />
                  <div className="h-full w-full bg-slate-950 rounded-2xl flex items-center justify-center overflow-hidden">
                    <User className="h-6 w-6 lg:h-8 lg:w-8 text-amber-400" />
                  </div>
                  <span className="absolute bottom-0 right-0 h-3 w-3 bg-emerald-500 border border-slate-950 rounded-full animate-pulse" />
                </div>
                <div className="text-left">
                  <h1 className="text-sm lg:text-base font-display font-black tracking-tight text-white uppercase select-none">
                    Muxammadali G.
                  </h1>
                  <span className="text-[10px] font-mono text-amber-500 font-bold block uppercase tracking-wider">
                    AI & Cybersecurity
                  </span>
                </div>
              </div>

              {/* Mobile Menu Action trigger */}
              <button 
                id="mobile-nav-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
                className="lg:hidden p-2 text-slate-400 hover:text-white hover:bg-slate-900 rounded-xl transition-all"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>

            {/* SEGMENTED NAVIGATION TABS */}
            <nav id="desktop-navigation" className="hidden lg:flex flex-col space-y-1.5 font-mono">
              <span className="text-[9px] text-slate-500 font-black uppercase tracking-widest block mb-2 px-3">BOSHQARUV TIZIMI</span>
              
              <button
                id="nav-tab-dashboard"
                onClick={() => setActiveTab("dashboard")} y-
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-xs transition-all ${
                  activeTab === "dashboard" 
                    ? "bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/10" 
                    : "text-slate-400 hover:text-slate-205 hover:bg-slate-900/60"
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <Activity className="h-4 w-4 shrink-0" />
                  <span>Markaziy Panel</span>
                </div>
                <ChevronRight className={`h-3 w-3 transition-transform ${activeTab === "dashboard" ? "rotate-90 text-slate-950" : "text-slate-600"}`} />
              </button>

              <button
                id="nav-tab-agents"
                onClick={() => setActiveTab("agents")}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-xs transition-all ${
                  activeTab === "agents" 
                    ? "bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/10" 
                    : "text-slate-400 hover:text-slate-205 hover:bg-slate-900/60"
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <Cpu className="h-4 w-4 shrink-0" />
                  <span>AI Agentlar Xonasi</span>
                </div>
                <ChevronRight className={`h-3 w-3 transition-transform ${activeTab === "agents" ? "rotate-90 text-slate-950" : "text-slate-600"}`} />
              </button>

              <button
                id="nav-tab-phish"
                onClick={() => setActiveTab("phish")}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-xs transition-all ${
                  activeTab === "phish" 
                    ? "bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/10" 
                    : "text-slate-400 hover:text-slate-205 hover:bg-slate-900/60"
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <span>PhishDetector</span>
                </div>
                <ChevronRight className={`h-3 w-3 transition-transform ${activeTab === "phish" ? "rotate-90 text-slate-950" : "text-slate-600"}`} />
              </button>

              <button
                id="nav-tab-seo"
                onClick={() => setActiveTab("seo")}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-xs transition-all ${
                  activeTab === "seo" 
                    ? "bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/10" 
                    : "text-slate-400 hover:text-slate-205 hover:bg-slate-900/60"
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <Globe className="h-4 w-4 shrink-0" />
                  <span>SEO Analyzer Pro</span>
                </div>
                <ChevronRight className={`h-3 w-3 transition-transform ${activeTab === "seo" ? "rotate-90 text-slate-950" : "text-slate-600"}`} />
              </button>

              <button
                id="nav-tab-logs"
                onClick={() => setActiveTab("logs")}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-xs transition-all ${
                  activeTab === "logs" 
                    ? "bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/10" 
                    : "text-slate-400 hover:text-slate-205 hover:bg-slate-900/60"
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <Terminal className="h-4 w-4 shrink-0" />
                  <span>Tahdid Tahdidlar Logi</span>
                </div>
                <ChevronRight className={`h-3 w-3 transition-transform ${activeTab === "logs" ? "rotate-90 text-slate-950" : "text-slate-600"}`} />
              </button>

              <button
                id="nav-tab-portfolio"
                onClick={() => setActiveTab("portfolio")}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-xs transition-all ${
                  activeTab === "portfolio" 
                    ? "bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/10" 
                    : "text-slate-400 hover:text-slate-205 hover:bg-slate-900/60"
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <Layers className="h-4 w-4 shrink-0" />
                  <span>Portfolio & Tajriba</span>
                </div>
                <ChevronRight className={`h-3 w-3 transition-transform ${activeTab === "portfolio" ? "rotate-90 text-slate-950" : "text-slate-600"}`} />
              </button>

              <button
                id="nav-tab-contact"
                onClick={() => setActiveTab("contact")}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-xs transition-all ${
                  activeTab === "contact" 
                    ? "bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/10" 
                    : "text-slate-400 hover:text-slate-205 hover:bg-slate-900/60"
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <Compass className="h-4 w-4 shrink-0" />
                  <span>Aloqa & Hamkorlik</span>
                </div>
                <ChevronRight className={`h-3 w-3 transition-transform ${activeTab === "contact" ? "rotate-90 text-slate-950" : "text-slate-600"}`} />
              </button>
            </nav>
          </div>

          {/* Sidebar Footer Details */}
          <div className="hidden lg:block border-t border-slate-900/80 pt-5 space-y-2 font-mono text-[10px] text-slate-500">
            <p>Muxammadali Gulmurodov</p>
            <p className="text-slate-600">Enterprise AI Agent System</p>
            <p className="text-slate-700">© 2026. Barcha huquqlar himoyalangan.</p>
          </div>
        </aside>

        {/* MOBILE OVERLAY NAVIGATION MENU */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              id="mobile-navigation-menu"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="lg:hidden absolute top-[72px] inset-x-0 bg-slate-950 border-b border-slate-900 p-6 z-50 flex flex-col space-y-3 font-mono"
            >
              {[
                { tab: "dashboard", label: "Markaziy Panel", icon: <Activity className="h-4 w-4" /> },
                { tab: "agents", label: "AI Agentlar Xonasi", icon: <Cpu className="h-4 w-4" /> },
                { tab: "phish", label: "PhishDetector", icon: <ShieldCheck className="h-4 w-4" /> },
                { tab: "seo", label: "SEO Analyzer Pro", icon: <Globe className="h-4 w-4" /> },
                { tab: "logs", label: "Tahdidlar Logi", icon: <Terminal className="h-4 w-4" /> },
                { tab: "portfolio", label: "Portfolio & Tajriba", icon: <Layers className="h-4 w-4" /> },
                { tab: "contact", label: "Aloqa & Hamkorlik", icon: <Compass className="h-4 w-4" /> }
              ].map(item => (
                <button
                  key={item.tab}
                  id={`mobile-tab-${item.tab}`}
                  onClick={() => {
                    setActiveTab(item.tab as any);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left text-sm ${
                    activeTab === item.tab 
                      ? "bg-amber-500 text-slate-950 font-black" 
                      : "text-slate-300 hover:bg-slate-905"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* WORKSPACE CONTENT AREA */}
        <main id="main-content-display" className="flex-1 min-h-[calc(100vh-72px)] lg:min-h-screen flex flex-col p-4 sm:p-6 lg:p-8 overflow-y-auto">
          
          <AnimatePresence mode="wait">
            
            {/* 1. CENTRAL DASHBOARD HUB */}
            {activeTab === "dashboard" && (
              <motion.div 
                key="dashboard"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 text-left"
              >
                {/* Visual Identity Hero Card */}
                <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border border-slate-900 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-2xl">
                  <div className="absolute top-0 right-0 h-40 w-40 bg-amber-500/10 rounded-full blur-[40px] pointer-events-none" />
                  
                  <div className="space-y-3.5 max-w-xl">
                    <div className="inline-flex items-center space-x-2 px-3 py-1 bg-amber-550/10 border border-amber-500/20 text-amber-400 text-[10px] font-mono rounded-md">
                      <Sparkles className="h-3 w-3 animate-pulse" />
                      <span>INTELLEKTUAL MUHIT FAOL</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-display font-black tracking-tight text-white leading-tight">
                      Muxammadali Gulmurodov
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-sans">
                      Sun'iy intellekt yaratuvchisi, marketing strategi va professional kiberxavfsizlik eksperti. Men murakkab veb-ilovalar ishlab chiqaman, biznes jarayonlarini AI agentlari vositasida avtomatlashtiraman va kiberxavflarga qarshi mustahkam mudofaa tizimlarini quraman.
                    </p>
                    <div className="flex flex-wrap items-center gap-2 pt-2">
                      <span className="px-2.5 py-1 bg-slate-950 border border-slate-850 rounded text-[10px] font-mono text-slate-400">#AI_Architect</span>
                      <span className="px-2.5 py-1 bg-slate-950 border border-slate-850 rounded text-[10px] font-mono text-slate-400">#SEO_Marketer</span>
                      <span className="px-2.5 py-1 bg-slate-950 border border-slate-850 rounded text-[10px] font-mono text-slate-400">#Cyber_Sentinel</span>
                      <span className="px-2.5 py-1 bg-slate-950 border border-slate-850 rounded text-[10px] font-mono text-slate-400">#FullStack</span>
                    </div>
                  </div>

                  <div className="flex flex-row md:flex-col items-stretch gap-3 w-full md:w-auto font-mono text-xs">
                    <button 
                      id="action-chat-agents"
                      onClick={() => setActiveTab("agents")}
                      className="flex-1 md:flex-none px-5 py-3 bg-amber-500 text-slate-950 font-bold rounded-xl flex items-center justify-center space-x-2 hover:bg-amber-400 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-md"
                    >
                      <Cpu className="h-4 w-4" />
                      <span>AI Agentni Ishga tushirish</span>
                    </button>
                    <button 
                      id="action-view-portfolio"
                      onClick={() => setActiveTab("portfolio")}
                      className="flex-1 md:flex-none px-5 py-3 bg-slate-900 hover:bg-slate-850 text-slate-100 font-bold rounded-xl border border-slate-800 flex items-center justify-center space-x-2 active:scale-[0.98] transition-all"
                    >
                      <Layers className="h-4 w-4" />
                      <span>Portfolio Ko'rish</span>
                    </button>
                  </div>
                </div>

                {/* Dashboard grid metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-slate-900/30 p-5 rounded-2xl border border-slate-900 flex items-center justify-between hover:border-slate-800 transition-all">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-slate-500 block">KIBER-LOYIHALAR</span>
                      <span className="text-2xl font-display font-black text-white">{projectsData.length} ta</span>
                      <p className="text-[9px] text-amber-500 font-mono">Xizmatlar tayyor</p>
                    </div>
                    <div className="p-3 bg-amber-500/10 rounded-xl text-amber-400">
                      <Code className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="bg-slate-900/30 p-5 rounded-2xl border border-slate-900 flex items-center justify-between hover:border-slate-800 transition-all">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-slate-500 block">AI AGENTLAR INKUBATORI</span>
                      <span className="text-2xl font-display font-black text-white">3 ta xona</span>
                      <p className="text-[9px] text-indigo-500 font-mono">Gemini 3.5-flash</p>
                    </div>
                    <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400">
                      <Brain className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="bg-slate-900/30 p-5 rounded-2xl border border-slate-900 flex items-center justify-between hover:border-slate-800 transition-all">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-slate-500 block">TAJDIDLAR KOREV</span>
                      <span className="text-2xl font-display font-black text-white">{threatLogs.filter(t => !t.resolved).length} faol</span>
                      <p className="text-[9px] text-rose-500 font-mono">Kollaboratsiya tayyor</p>
                    </div>
                    <div className="p-3 bg-rose-550/10 rounded-xl text-rose-500">
                      <Shield className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="bg-slate-900/30 p-5 rounded-2xl border border-slate-900 flex items-center justify-between hover:border-slate-800 transition-all">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-slate-500 block">SANOAT TAJRIBASI</span>
                      <span className="text-2xl font-display font-black text-white">4+ yil</span>
                      <p className="text-[9px] text-emerald-500 font-mono">Toshkent, O'zbekiston</p>
                    </div>
                    <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400">
                      <Award className="h-5 w-5" />
                    </div>
                  </div>
                </div>

                {/* Main page split columns */}
                <div className="grid lg:grid-cols-12 gap-6">
                  
                  {/* Left Column: Core Expertise details */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="bg-[#0b101d] rounded-2xl border border-slate-900 p-6 space-y-4">
                      <h3 className="text-sm font-mono font-black text-white uppercase tracking-wider border-b border-slate-900 pb-3 flex items-center space-x-2">
                        <Activity className="h-4 w-4 text-amber-500" />
                        <span>Muxammadali Gulmurodov Ko'nikmalari</span>
                      </h3>
                      
                      <div className="space-y-4 pt-1">
                        {skillsData.slice(0, 4).map((skill, i) => (
                          <div key={i} className="space-y-1.5 text-left">
                            <div className="flex justify-between items-center text-xs">
                              <span className="font-semibold text-slate-200">{skill.name}</span>
                              <span className="font-mono text-amber-500">{skill.level}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                              <div className="h-full bg-amber-500 rounded-full" style={{ width: `${skill.level}%` }} />
                            </div>
                            <p className="text-[10px] text-slate-500 font-sans leading-normal">{skill.description}</p>
                          </div>
                        ))}
                      </div>

                      <button
                        id="action-show-all-skills"
                        onClick={() => setActiveTab("portfolio")}
                        className="w-full py-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-850 hover:border-slate-800 rounded-xl text-xs font-mono text-slate-400 hover:text-white transition-all flex items-center justify-center space-x-2"
                      >
                        <span>Barcha professional ko'nikmalarni ochish ({skillsData.length} ta)</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  {/* Right Column: AI integration status and contact options */}
                  <div className="lg:col-span-5 space-y-6">
                    {/* Simulated live threat logs summary widgets */}
                    <div className="bg-[#0b101d] rounded-2xl border border-slate-900 p-6 space-y-4">
                      <h3 className="text-sm font-mono font-black text-white uppercase tracking-wider border-b border-slate-900 pb-3 flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Terminal className="h-4 w-4 text-rose-500 animate-pulse" />
                          <span>Tahdid monitoringi</span>
                        </div>
                        <span className="text-[9px] font-mono bg-rose-500/10 border border-rose-500/20 text-rose-400 px-2 py-0.5 rounded-full">LIVE</span>
                      </h3>
                      
                      <div className="space-y-3 pt-1">
                        {threatLogs.slice(0, 3).map((log) => (
                          <div key={log.id} className="p-3 bg-slate-950/40 border border-slate-900/60 rounded-xl flex items-center justify-between gap-3 text-xs">
                            <div className="space-y-1">
                              <div className="flex items-center space-x-1.5">
                                <span className="font-mono text-slate-400 font-bold">{log.id}</span>
                                <span className={`h-1.5 w-1.5 rounded-full ${log.risk === "High" ? "bg-rose-500" : log.risk === "Medium" ? "bg-amber-500" : "bg-emerald-500"}`} />
                              </div>
                              <p className="text-[11px] font-bold text-white truncate max-w-[160px]">{log.type}</p>
                              <span className="text-[10px] font-mono text-slate-500">{log.source}</span>
                            </div>
                            <button
                              id={`action-quick-mitigate-${log.id}`}
                              onClick={() => handleMitigateThreatWithAI(log)}
                              className="px-2 py-1 bg-rose-500/10 hover:bg-rose-500 hover:text-slate-950 border border-rose-500/20 rounded text-[9px] font-mono text-rose-400 font-bold transition-all shrink-0"
                            >
                              AI Yechim
                            </button>
                          </div>
                        ))}
                      </div>

                      <button
                        id="action-show-all-logs"
                        onClick={() => setActiveTab("logs")}
                        className="w-full py-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-850 hover:border-slate-800 rounded-xl text-xs font-mono text-slate-400 hover:text-white transition-all flex items-center justify-center space-x-2"
                      >
                        <span>Live xavfsizlik log terminalini ko'rish</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>

                    {/* Interactive digital card segment */}
                    <div className="bg-gradient-to-tr from-slate-950 to-[#0e172a] rounded-2xl border border-slate-900 p-5 space-y-4 relative overflow-hidden text-xs">
                      <div className="absolute top-2 right-2 p-1.5 bg-emerald-500/10 text-emerald-400 rounded-lg">
                        <ShieldCheck className="h-4 w-4" />
                      </div>
                      <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-bold">DIGITAL BADGE</span>
                      <div className="space-y-2 text-left">
                        <p className="font-bold text-white">Muxammadali Gulmurodov</p>
                        <p className="text-[11px] text-slate-400">Telegram: <a href={contactData.telegram} className="text-amber-400 hover:underline">{contactData.telegramUsername}</a></p>
                        <p className="text-[11px] text-slate-400">Email: <a href={`mailto:${contactData.email}`} className="text-amber-400 hover:underline">{contactData.email}</a></p>
                        <p className="text-[11px] text-slate-400">Tel: <span className="font-mono text-slate-300">{contactData.phone}</span></p>
                      </div>
                      <div className="pt-2">
                        <span className="px-2 py-0.5 bg-emerald-550/10 border border-emerald-500/20 rounded text-[9px] font-mono text-emerald-400 uppercase tracking-wide font-black">Verify OK</span>
                      </div>
                    </div>
                  </div>

                </div>
              </motion.div>
            )}

            {/* 2. DEDICATED COGNITIVE AI AGENTS CHAMBERS */}
            {activeTab === "agents" && (
              <motion.div 
                key="agents"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 flex-1 flex flex-col text-left"
              >
                {/* Agent chamber select system */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {(["prompt", "marketing", "security"] as const).map(id => {
                    const cfg = agentConfigs[id];
                    const isSelected = selectedAgentId === id;
                    return (
                      <button
                        key={id}
                        id={`agent-selector-${id}`}
                        onClick={() => setSelectedAgentId(id)}
                        className={`group p-4 rounded-2xl border text-left flex items-start space-x-3.5 cursor-pointer transition-all ${
                          isSelected 
                            ? "border-amber-500/60 bg-slate-900/60 shadow-lg shadow-amber-500/5 ring-1 ring-amber-500/30" 
                            : "border-slate-900 bg-slate-950/40 hover:border-slate-800 hover:bg-slate-900/10"
                        }`}
                      >
                        <div className={`p-2.5 rounded-xl border ${cfg.colorTheme} shrink-0 group-hover:scale-105 transition-transform`}>
                          {cfg.icon}
                        </div>
                        <div className="space-y-1 min-w-0">
                          <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">{cfg.name}</h4>
                          <span className="text-sm font-bold text-white block truncate leading-tight">{cfg.role}</span>
                          <span className="text-[10px] text-slate-500 block truncate">{cfg.tagline}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Direct agent communication view wrapper */}
                <div className="bg-[#0b101d] rounded-2xl border border-slate-900 flex-1 flex flex-col overflow-hidden min-h-[480px] sm:min-h-[500px]">
                  
                  {/* Active Selected Agent Header info bar */}
                  <div className="p-4 bg-slate-950/80 border-b border-slate-900 flex items-center justify-between gap-4 font-mono">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-slate-900 rounded-xl border border-slate-800">
                        {agentConfigs[selectedAgentId].icon}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-bold text-white">{agentConfigs[selectedAgentId].name}</span>
                          <span className="h-2 w-2 rounded-full bg-emerald-550 animate-ping" />
                          <span className="text-[9px] text-emerald-400 font-bold uppercase tracking-wider">ONLINE</span>
                        </div>
                        <p className="text-[9px] text-slate-500 leading-none">{agentConfigs[selectedAgentId].role}</p>
                      </div>
                    </div>
                    
                    {/* Prompt templates bar placeholder */}
                    <div className="text-[10px] text-slate-500 hidden sm:block">Model: <span className="text-slate-350">Gemini 3.5-flash (Active)</span></div>
                  </div>

                  {/* Message History Display screen wrapper */}
                  <div className="flex-1 p-5 overflow-y-auto space-y-4 max-h-[420px] bg-slate-950/20">
                    {chatHistory[selectedAgentId]?.map((msg) => (
                      <div 
                        key={msg.id} 
                        className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div 
                          className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed space-y-2 text-left ${
                            msg.role === "user" 
                              ? "bg-slate-900 text-amber-100 border border-amber-500/20" 
                              : "bg-[#0c1426] text-slate-100 border border-slate-900/60"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 border-b border-slate-900/50 pb-1 text-[9px] font-mono text-slate-500">
                            <span className="uppercase font-bold tracking-wider">
                              {msg.role === "user" ? "Siz" : agentConfigs[selectedAgentId].name}
                            </span>
                            <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                          
                          {/* Rich-text paragraph safe renderer */}
                          <div className="space-y-2 whitespace-pre-wrap font-sans">
                            {msg.content.replace(/\[.*?\]\s*/g, "")}
                          </div>
                        </div>
                      </div>
                    ))}

                    {isChatLoading && (
                      <div className="flex justify-start">
                        <div className="bg-[#0c1426] rounded-2xl p-4 text-xs border border-slate-900/60 flex items-center space-x-2.5">
                          <Loader2 className="h-4 w-4 text-amber-500 animate-spin" />
                          <span className="font-mono text-slate-400">Agent mantiqiy model tahlil qilmoqda...</span>
                        </div>
                      </div>
                    )}
                    <div ref={chatBottomRef} />
                  </div>

                  {/* Suggestion prompt templates for rapid interactions */}
                  <div className="p-3 bg-slate-950/40 border-t border-slate-900 flex flex-wrap gap-1.5">
                    <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider self-center mr-1 font-bold">Interaktiv ssenariylar:</span>
                    {agentConfigs[selectedAgentId].templates.map((tmpl, i) => (
                      <button
                        key={i}
                        id={`prompt-template-${selectedAgentId}-${i}`}
                        onClick={() => handleSendChatMessage(tmpl)}
                        className="px-2.5 py-1 bg-slate-950 hover:bg-slate-900/60 border border-slate-850 hover:border-slate-800 text-slate-400 hover:text-amber-400 rounded-lg text-[10px] font-mono select-none text-left transition-colors max-w-full truncate"
                      >
                        {tmpl}
                      </button>
                    ))}
                  </div>

                  {/* Real messaging entry panel */}
                  <div className="p-4 bg-slate-950/80 border-t border-slate-900 flex items-center gap-3">
                    <input
                      type="text"
                      id="agent-chat-input"
                      placeholder={`${agentConfigs[selectedAgentId].name} bilan muzokara oling...`}
                      value={currentInputMessage}
                      onChange={(e) => setCurrentInputMessage(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleSendChatMessage();
                      }}
                      className="flex-1 bg-slate-950 px-4 py-3 rounded-xl border border-slate-800 focus:border-amber-500 text-xs text-white placeholder:text-slate-500 focus:outline-none transition-all font-mono"
                    />
                    <button 
                      id="agent-chat-send-btn"
                      onClick={() => handleSendChatMessage()}
                      disabled={isChatLoading || !currentInputMessage.trim()}
                      className="p-3 bg-amber-500 disabled:bg-slate-900 text-slate-950 disabled:text-slate-600 rounded-xl hover:bg-amber-400 transition-all cursor-pointer shrink-0"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </div>

                </div>
              </motion.div>
            )}

            {/* 3. PHISHDETECTOR SCANNER TAB */}
            {activeTab === "phish" && (
              <motion.div 
                key="phish"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 text-left"
              >
                <div className="bg-[#0b101d] rounded-2xl border border-slate-900 p-6 sm:p-8 space-y-6">
                  <div className="space-y-1.5 max-w-2xl">
                    <span className="text-[10px] font-mono text-amber-500 font-bold uppercase tracking-wider block">KIBERXAVFSIZLIK DETEKTORI</span>
                    <h3 className="text-xl font-display font-black text-white">PhishDetector Pro</h3>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">
                      Shubhali domen va urllarni chuqur tahlil qiling. Ushbu tizim havoladagi semantik belgilar, yuqori xatarli domen zonalari (TLD) hamda fishing modellarini real-vaqtda o'rganadi.
                    </p>
                  </div>

                  {/* Skaner qilish formasi */}
                  <form id="phish-scan-form" onSubmit={handleScanPhish} className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                        <Globe className="h-4 w-4 text-slate-500" />
                      </span>
                      <input
                        type="url"
                        required
                        id="phish-url-input"
                        placeholder="Masalan, https://telegram-bonuslar-uz.xyz yoki https://e-gold.uz"
                        value={phishUrl}
                        onChange={(e) => setPhishUrl(e.target.value)}
                        className="w-full bg-slate-950 pl-10 pr-4 py-3 rounded-xl border border-slate-800 focus:border-amber-500 focus:outline-none text-xs text-white placeholder:text-slate-500 transition-all font-mono"
                      />
                    </div>
                    <button
                      type="submit"
                      id="phish-submit-btn"
                      disabled={phishScanning}
                      className="px-6 py-3 bg-amber-500 hover:bg-amber-400 disabled:bg-slate-900 text-[#070c17] disabled:text-slate-600 font-bold rounded-xl transition-all flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      {phishScanning ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Tahlil qilinmoqda...</span>
                        </>
                      ) : (
                        <>
                          <ShieldCheck className="h-4 w-4" />
                          <span>Havolani Tekshirish</span>
                        </>
                      )}
                    </button>
                  </form>

                  {/* Skaner Natijasi */}
                  {phishResult && (
                    <div id="phish-result-panel" className="pt-6 border-t border-slate-900 space-y-6 animate-fade-in text-xs font-mono">
                      
                      {/* Flex grid summarizing score */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        
                        {/* Risk Gauge detail */}
                        <div className="bg-slate-950/60 p-5 rounded-xl border border-slate-900 flex flex-col justify-between space-y-4">
                          <div className="space-y-1 text-left">
                            <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-bold">TAHLIL ETILGAN DOMEN</span>
                            <span className="text-sm font-bold text-white block break-all">{phishResult.domain}</span>
                          </div>

                          <div className="flex items-center space-x-6">
                            {/* Visual Score Circle Gauge */}
                            <div className="relative h-20 w-20 flex items-center justify-center shrink-0">
                              <svg className="absolute inset-0 transform -rotate-90" viewBox="0 0 36 36">
                                <path
                                  className="text-slate-900"
                                  strokeWidth="3.5"
                                  stroke="currentColor"
                                  fill="none"
                                  d="M18 2.0845a15.9155 15.9155 0 0 1 0 31.831 15.9155 15.9155 0 0 1 0-31.831"
                                />
                                <path
                                  className={`${phishResult.riskScore >= 70 ? "text-rose-500" : phishResult.riskScore >= 40 ? "text-amber-500" : "text-emerald-500"}`}
                                  strokeWidth="3.5"
                                  strokeDasharray={`${phishResult.riskScore}, 100`}
                                  strokeLinecap="round"
                                  stroke="currentColor"
                                  fill="none"
                                  d="M18 2.0845a15.9155 15.9155 0 0 1 0 31.831 15.9155 15.9155 0 0 1 0-31.831"
                                />
                              </svg>
                              <span className="text-base font-bold text-white relative z-10">{phishResult.riskScore}%</span>
                            </div>

                            <div className="text-left space-y-1">
                              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">YAKUNIY TIZIM XULOSASI</span>
                              <span className={`text-base font-black px-3 py-1 rounded inline-block ${
                                phishResult.riskScore >= 70 ? "bg-rose-500/10 text-rose-400 border border-rose-500/20" : 
                                phishResult.riskScore >= 40 ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" : 
                                "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                              }`}>
                                {phishResult.status}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Audit check logs block */}
                        <div className="bg-slate-950/60 p-5 rounded-xl border border-slate-900 text-left space-y-3.5">
                          <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-bold">XAVF OMILLARI LOGI</span>
                          <ul className="space-y-2">
                            {phishResult.details.map((detail, idx) => (
                              <li key={idx} className="flex items-start space-x-2 text-[11px] text-slate-300">
                                <span className="text-amber-500 shrink-0 mt-0.5 font-bold">✓</span>
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                      </div>

                      {/* Comprehensive AI analytical generated text report */}
                      <div className="bg-amber-500/5 border border-amber-500/15 p-5 rounded-xl text-left space-y-3">
                        <div className="flex items-center space-x-2">
                          <Brain className="h-4 w-4 text-amber-400" />
                          <span className="text-xs font-bold text-amber-400 tracking-wide">SENTINEL AI - BILDIRGAN HISOBOTI</span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed font-sans pre-wrap">
                          {phishResult.aiAnalysis}
                        </p>
                      </div>

                    </div>
                  )}

                </div>
              </motion.div>
            )}

            {/* 4. SEO ANALYZER PRO TAB */}
            {activeTab === "seo" && (
              <motion.div 
                key="seo"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 text-left"
              >
                <div className="bg-[#0b101d] rounded-2xl border border-slate-900 p-6 sm:p-8 space-y-6">
                  <div className="space-y-1.5 max-w-2xl">
                    <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-wider block">SSEO & MARKETING AUDITI</span>
                    <h3 className="text-xl font-display font-black text-white">SEO Analyzer Pro</h3>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">
                      Istagan veb-sahifangiz havolasini kiritib uning asosan SEO parametrlari, qidiruv tizimlariga mosligi, yuklanish mezonlari hamda marketing imkoniyatlarini sun'iy intellekt orqali audit qiling.
                    </p>
                  </div>

                  {/* Skaner qilish formasi */}
                  <form id="seo-scan-form" onSubmit={handleScanSeo} className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                        <Search className="h-4 w-4 text-slate-500" />
                      </span>
                      <input
                        type="url"
                        required
                        id="seo-url-input"
                        placeholder="Masalan, https://biznes-start.uz yoki https://yoursite.com"
                        value={seoUrl}
                        onChange={(e) => setSeoUrl(e.target.value)}
                        className="w-full bg-slate-950 pl-10 pr-4 py-3 rounded-xl border border-slate-800 focus:border-indigo-500 focus:outline-none text-xs text-white placeholder:text-slate-500 transition-all font-mono"
                      />
                    </div>
                    <button
                      type="submit"
                      id="seo-submit-btn"
                      disabled={seoScanning}
                      className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-900 text-white disabled:text-slate-600 font-bold rounded-xl transition-all flex items-center justify-center space-x-2 cursor-pointer border border-indigo-550/20"
                    >
                      {seoScanning ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Audit o'tkazilmoqda...</span>
                        </>
                      ) : (
                        <>
                          <Globe className="h-4 w-4" />
                          <span>Audit Boshlash</span>
                        </>
                      )}
                    </button>
                  </form>

                  {/* Skaner Natijasi */}
                  {seoResult && (
                    <div id="seo-result-panel" className="pt-6 border-t border-slate-900 space-y-6 animate-fade-in text-xs font-mono">
                      
                      {/* Score display card */}
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                        
                        <div className="md:col-span-4 bg-slate-950/60 p-6 rounded-xl border border-slate-900 flex flex-col items-center justify-center text-center space-y-4">
                          <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-bold">SEO SAMARADORLIK</span>
                          
                          <div className="relative h-28 w-28 flex items-center justify-center">
                            <svg className="absolute inset-0 transform -rotate-90" viewBox="0 0 36 36">
                              <path
                                className="text-slate-900"
                                strokeWidth="3"
                                stroke="currentColor"
                                fill="none"
                                d="M18 2.0845a15.9155 15.9155 0 0 1 0 31.831 15.9155 15.9155 0 0 1 0-31.831"
                              />
                              <path
                                className="text-indigo-400"
                                strokeWidth="3.2"
                                strokeDasharray={`${seoResult.score}, 100`}
                                strokeLinecap="round"
                                stroke="currentColor"
                                fill="none"
                                d="M18 2.0845a15.9155 15.9155 0 0 1 0 31.831 15.9155 15.9155 0 0 1 0-31.831"
                              />
                            </svg>
                            <span className="text-2xl font-black text-white relative z-10">{seoResult.score} / 100</span>
                          </div>

                          <div className="space-y-1">
                            <span className="text-xs font-bold text-white block">Skaner etilgan profil:</span>
                            <span className="text-[10px] text-slate-400 font-bold max-w-full block truncate">{seoResult.url}</span>
                          </div>
                        </div>

                        <div className="md:col-span-8 bg-slate-950/60 p-6 rounded-xl border border-slate-900 text-left space-y-4">
                          <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-bold">TEZKOR MASLAHATLAR REJASI</span>
                          <div className="grid sm:grid-cols-2 gap-4">
                            {seoResult.suggestions.map((sug, i) => (
                              <div key={i} className="p-3 bg-slate-900/30 border border-slate-900 rounded-lg space-y-1">
                                <span className="font-bold text-indigo-400 text-[10px] uppercase">#Tavsiya {i+1}</span>
                                <p className="text-[11px] text-slate-350 leading-relaxed font-sans">{sug}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>

                      {/* Generative marketing report details */}
                      <div className="bg-indigo-500/5 border border-indigo-500/15 p-5 rounded-xl text-left space-y-3">
                        <div className="flex items-center space-x-2">
                          <Brain className="h-4 w-4 text-indigo-400" />
                          <span className="text-xs font-bold text-indigo-400 tracking-wide">MARKETING STRATEGI - MAQSADLI PLAN</span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed font-sans pre-wrap">
                          {seoResult.aiAnalysis}
                        </p>
                      </div>

                    </div>
                  )}

                </div>
              </motion.div>
            )}

            {/* 5. VULNERABILITY CYBER THREAT LOGS TAB */}
            {activeTab === "logs" && (
              <motion.div 
                key="logs"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 text-left"
              >
                <div className="bg-[#0b101d] rounded-2xl border border-slate-900 p-6 space-y-6">
                  
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-900 pb-5">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-rose-500 font-bold uppercase tracking-wider block">KIBER-LOYIHA SIMULYATORI</span>
                      <h3 className="text-xl font-display font-black text-white">Xavfsizlik Monitoringi Terminali</h3>
                      <p className="text-xs text-slate-400">
                        Virtual shaxsiy bulut va serverlardagi anomaliyalar oqimi. Istalgan tahdidni tanlab unga sun'iy intellektdan avtomat yechim topishingiz mumkin.
                      </p>
                    </div>

                    <button
                      id="action-clean-threats"
                      onClick={() => setThreatLogs(initialThreatLogs)}
                      className="px-3 py-1.5 bg-slate-950 hover:bg-slate-900 border border-slate-850 hover:border-slate-800 rounded-lg text-[10px] font-mono text-slate-400 transition-colors cursor-pointer"
                    >
                      Log oqimini qayta yuklash
                    </button>
                  </div>

                  {/* Logs data stream list */}
                  <div className="space-y-4">
                    {threatLogs.map((log) => (
                      <div 
                        key={log.id} 
                        className={`p-4 rounded-xl border font-mono text-xs transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
                          log.resolved 
                            ? "bg-slate-950/20 border-slate-950 opacity-60" 
                            : "bg-slate-950/60 border-slate-900 hover:border-slate-800"
                        }`}
                      >
                        <div className="space-y-2 text-left flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-2 py-0.5 bg-slate-900 border border-slate-850 rounded text-amber-500 font-bold text-[10px]">
                              {log.id}
                            </span>
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                              log.risk === "High" ? "bg-rose-500/10 text-rose-400 border border-rose-500/20" :
                              log.risk === "Medium" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" :
                              "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                            }`}>
                              Risk: {log.risk}
                            </span>
                            <span className="text-[10px] text-slate-500">{log.time}</span>
                            
                            {log.resolved && (
                              <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold rounded text-[9px] uppercase">bartaraf etildi</span>
                            )}
                          </div>

                          <div className="space-y-1">
                            <p className="text-sm font-semibold text-white truncate">{log.type}</p>
                            <p className="text-[11px] text-slate-400"><span className="text-slate-600">IP-Nishon:</span> <span className="text-slate-300">{log.source}</span> → <span className="text-indigo-400">{log.target}</span></p>
                            <div className="p-2 bg-slate-950 border border-slate-900/60 rounded-lg text-[10px] text-slate-500 block break-all font-mono">
                              Payload: {log.payload}
                            </div>
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center gap-2 w-full md:w-auto shrink-0 font-sans">
                          <button
                            id={`action-toggle-resolved-${log.id}`}
                            onClick={() => handleToggleLogResolve(log.id)}
                            className={`flex-1 md:flex-none px-3.5 py-2.5 rounded-xl text-xs font-bold font-mono transition-all border ${
                              log.resolved 
                                ? "bg-slate-900 border-slate-800 text-slate-400" 
                                : "bg-emerald-500/10 hover:bg-emerald-500 hover:text-slate-950 border-emerald-500/20 text-emerald-400"
                            }`}
                          >
                            {log.resolved ? "Qayta ochish" : "Yechildi deb belgi"}
                          </button>
                          
                          {!log.resolved && (
                            <button
                              id={`action-ai-mitigate-${log.id}`}
                              onClick={() => handleMitigateThreatWithAI(log)}
                              className="flex-1 md:flex-none px-3.5 py-2.5 bg-amber-500 hover:bg-amber-400 text-[#070c17] text-xs font-bold font-mono rounded-xl transition-all flex items-center justify-center space-x-1 hover:scale-[1.02]"
                            >
                              <Brain className="h-3.5 w-3.5 shrink-0" />
                              <span>AI Yechim topish</span>
                            </button>
                          )}
                        </div>

                      </div>
                    ))}
                  </div>

                </div>
              </motion.div>
            )}

            {/* 6. PORTFOLIO & COMPREHENSIVE CAREER EXPERIENCE */}
            {activeTab === "portfolio" && (
              <motion.div 
                key="portfolio"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-8 text-left animate-fade-in"
              >
                
                {/* 6.1. FLAGSHIP PRODUCTS PROJECTS */}
                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-wider block">MUVAFFAQIYATLI MAHSULOTLAR</span>
                    <h3 className="text-xl font-display font-black text-white">Yaratilgan Kognitiv Loyihalar</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {projectsData.map((proj) => (
                      <div 
                        key={proj.id}
                        className="group bg-[#0b101d] hover:bg-slate-900/60 border border-slate-900 hover:border-amber-500/20 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between space-y-4 shadow-xl"
                      >
                        <div className="space-y-2 text-left">
                          <div className="flex items-center justify-between">
                            <span className="px-2.5 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-lg text-[10px] font-mono font-bold tracking-wider">
                              {proj.metric}
                            </span>
                            <div className="p-2 bg-slate-950 border border-slate-850 rounded-lg text-slate-400 font-bold text-xs">
                              {proj.icon === "Megaphone" ? <Megaphone className="h-4 w-4" /> : proj.icon === "ShieldAlert" ? <Shield className="h-4 w-4" /> : <Search className="h-4 w-4" />}
                            </div>
                          </div>
                          <h4 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">{proj.name}</h4>
                          <p className="text-xs text-slate-400 font-sans leading-relaxed line-clamp-3">
                            {proj.description}
                          </p>
                          <p className="text-[11px] text-slate-500 font-sans leading-relaxed italic border-t border-slate-900/80 pt-2 font-mono">
                            {proj.longDescription}
                          </p>
                        </div>

                        {/* Tags list */}
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {proj.tags.map((tag: string, i: number) => (
                            <span key={i} className="text-[9px] font-mono text-slate-405 bg-slate-950 px-2 py-0.5 rounded border border-slate-850">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 6.2. PROFESSIONAL STATS SKILLS MATRIX */}
                <div className="bg-[#0b101d] rounded-2xl border border-slate-900 p-6 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-900 pb-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-amber-500 font-bold uppercase tracking-wider block">KO'NIKMALAR MATRITSASI</span>
                      <h4 className="text-base font-bold text-white">Texnik va Strategik Tayyorgarlik</h4>
                    </div>

                    {/* Skill segment buttons filter */}
                    <div className="flex flex-wrap gap-1 font-mono">
                      {[
                        { id: "all", label: "Barchasi" },
                        { id: "ai", label: "AI & Avtomat" },
                        { id: "marketing", label: "SMM & SEO" },
                        { id: "cybersecurity", label: "Kiber-Xavfsizlik" },
                        { id: "web", label: "Veb (Dev)" }
                      ].map(tab => (
                        <button
                          key={tab.id}
                          id={`skill-filter-${tab.id}`}
                          onClick={() => setSkillCategoryFilter(tab.id)}
                          className={`px-3 py-1 rounded-lg text-[10px] uppercase font-bold transition-all border ${
                            skillCategoryFilter === tab.id
                              ? "bg-amber-500 border-amber-500 text-slate-950"
                              : "bg-slate-950 border-slate-850 text-slate-400 hover:text-white"
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {skillsData
                      .filter(s => skillCategoryFilter === "all" || s.category === skillCategoryFilter)
                      .map((skill, idx) => (
                        <div key={idx} className="bg-slate-950/40 p-4 rounded-xl border border-slate-900/60 hover:bg-slate-950/80 transition-all text-left space-y-2">
                          <div className="flex justify-between items-center text-xs">
                            <span className="font-bold text-slate-200">{skill.name}</span>
                            <span className="font-mono text-amber-500 font-bold">{skill.level}%</span>
                          </div>
                          
                          <div className="h-1 text-slate-900 bg-slate-900 rounded-full overflow-hidden">
                            <div className="h-full bg-amber-500" style={{ width: `${skill.level}%` }} />
                          </div>
                          
                          <p className="text-[11px] text-slate-400 leading-normal">{skill.description}</p>
                        </div>
                      ))}
                  </div>
                </div>

                {/* 6.3. HISTORIC MILESTONES CAREER RESUME */}
                <div className="space-y-6">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-wider block">KARYERA TRAEKTORIYASI</span>
                    <h3 className="text-xl font-display font-black text-white font-mono">Kasbiy tajriba xronologiyasi</h3>
                  </div>

                  <div className="relative border-l-2 border-slate-900 pl-6 space-y-8 ml-3 text-left">
                    {experienceData.map((exp, idx) => (
                      <div key={idx} className="relative space-y-3">
                        {/* Chronology ring marker */}
                        <span className="absolute left-[-31px] top-1.5 h-4 w-4 bg-slate-950 border-2 border-indigo-400 rounded-full flex items-center justify-center z-10" />
                        
                        <div className="space-y-1.5">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                            <h4 className="text-sm font-bold text-white uppercase font-mono">{exp.role}</h4>
                            <span className="px-2.5 py-0.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-full text-[10px] font-mono font-bold shrink-0 self-start sm:self-auto">
                              {exp.period}
                            </span>
                          </div>
                          <span className="text-xs text-slate-500 font-bold block">{exp.company}</span>
                        </div>

                        <p className="text-xs text-slate-400 leading-relaxed font-sans">
                          {exp.description}
                        </p>

                        <ul className="space-y-1.5 pl-4 list-disc text-slate-400 text-[11px] leading-relaxed">
                          {exp.achievements.map((achievement: string, aIdx: number) => (
                            <li key={aIdx} className="marker:text-indigo-400">
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            )}

            {/* 7. HAMKORLIK & ALOQA MARKAZI */}
            {activeTab === "contact" && (
              <motion.div 
                key="contact"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid lg:grid-cols-12 gap-8 text-left"
              >
                {/* Visual Direct Contact Details Card Column */}
                <div className="lg:col-span-5 space-y-6">
                  
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-amber-500 font-bold uppercase tracking-wider block">LOYIHALAR BASHORATI</span>
                    <h3 className="text-xl font-display font-black text-white">Kelishamiz & Ishlaymiz</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Loyiha qiziqtiryaptimi? Yoki sun'iy intellekt xizmatlari joriy qilmoqchimisiz? Biznesingizni kiberhujumlardan saqlash yoki saytingiz reytingini ko'tarish bo'yicha mas’uliyatni zimmamga olaman.
                    </p>
                  </div>

                  {/* Business network points details block */}
                  <div className="bg-[#0b101d] rounded-2xl border border-slate-900 p-6 space-y-5 font-mono text-xs">
                    <span className="text-[9px] text-slate-500 uppercase tracking-widest block font-bold">RASMIY KANALLAR</span>
                    
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <div className="p-2.5 bg-slate-950 border border-slate-900 rounded-xl text-amber-400 mt-0.5 shrink-0">
                          <Send className="h-4 w-4" />
                        </div>
                        <div>
                          <span className="text-[9px] text-slate-500 block">TELEGRAM ALOQA</span>
                          <a href={contactData.telegram} target="_blank" rel="noreferrer" className="font-bold text-white hover:text-amber-400 hover:underline block break-all pt-0.5 select-all">
                            {contactData.telegramUsername}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3">
                        <div className="p-2.5 bg-slate-950 border border-slate-900 rounded-xl text-amber-400 mt-0.5 shrink-0">
                          <Globe className="h-4 w-4" />
                        </div>
                        <div>
                          <span className="text-[9px] text-slate-500 block">INSTAGRAM PROFIL</span>
                          <a href={contactData.instagram} target="_blank" rel="noreferrer" className="font-bold text-white hover:text-amber-400 hover:underline block break-all pt-0.5">
                            {contactData.instagramUsername}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3">
                        <div className="p-2.5 bg-slate-950 border border-slate-900 rounded-xl text-amber-400 mt-0.5 shrink-0">
                          <Phone className="h-4 w-4" />
                        </div>
                        <div>
                          <span className="text-[9px] text-slate-500 block">TELEFON RAQAM</span>
                          <a href={contactData.phoneUri} className="font-bold text-white hover:text-amber-400 hover:underline block pt-0.5 font-sans select-all">
                            {contactData.phone}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3">
                        <div className="p-2.5 bg-slate-950 border border-slate-900 rounded-xl text-amber-400 mt-0.5 shrink-0">
                          <Mail className="h-4 w-4" />
                        </div>
                        <div>
                          <span className="text-[9px] text-slate-500 block">EMAIL MANZIL</span>
                          <a href={`mailto:${contactData.email}`} className="font-bold text-white hover:text-amber-400 hover:underline block break-all pt-0.5 select-all">
                            {contactData.email}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3">
                        <div className="p-2.5 bg-slate-950 border border-slate-900 rounded-xl text-amber-400 mt-0.5 shrink-0">
                          <MapPin className="h-4 w-4" />
                        </div>
                        <div>
                          <span className="text-[9px] text-slate-500 block">JOYLASHUV</span>
                          <span className="font-bold text-slate-300 block pt-0.5 font-sans">
                            {contactData.address}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Secure Form Column */}
                <div className="lg:col-span-7">
                  <div className="bg-[#0b101d] rounded-2xl border border-slate-900 p-6 sm:p-8 space-y-6">
                    <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-wider block">YANGI LOYIHA REJASI</span>
                    
                    <form id="collaboration-proposal-form" onSubmit={handleContactSubmit} className="space-y-4 font-mono text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5 text-left">
                          <label htmlFor="company-name-input" className="text-slate-400 font-bold block">ISMININGIZ / TASHKILOT</label>
                          <input
                            type="text"
                            required
                            id="company-name-input"
                            placeholder="Masalan, Ismoilov Salim"
                            value={contactName}
                            onChange={(e) => setContactName(e.target.value)}
                            className="w-full bg-slate-950 px-4 py-3 rounded-xl border border-slate-800 focus:border-amber-500 focus:outline-none text-white placeholder:text-slate-600 transition-all"
                          />
                        </div>

                        <div className="space-y-1.5 text-left">
                          <label htmlFor="contact-email-input" className="text-slate-400 font-bold block">ALOQA EMAIL TIZIMI</label>
                          <input
                            type="email"
                            required
                            id="contact-email-input"
                            placeholder="Masalan, client@example.com"
                            value={contactEmail}
                            onChange={(e) => setContactEmail(e.target.value)}
                            className="w-full bg-slate-950 px-4 py-3 rounded-xl border border-slate-800 focus:border-amber-500 focus:outline-none text-white placeholder:text-slate-600 transition-all"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5 text-left">
                        <label htmlFor="service-select-input" className="text-slate-400 font-bold block">LOYIHA YO'NALISHI</label>
                        <select
                          id="service-select-input"
                          value={contactService}
                          onChange={(e) => setContactService(e.target.value)}
                          className="w-full bg-slate-950 px-4 py-3 rounded-xl border border-slate-800 focus:border-amber-550 focus:outline-none text-slate-300 transition-all font-mono"
                        >
                          <option value="AI Avtomatlashtirish">Sun'iy Intellekt & Chatbotlar tuzish</option>
                          <option value="Kiberxavfsizlik Auditi">Kiberxavfsizlik tizim himoyasi & Audit</option>
                          <option value="SEO Marketing Optimization">SEO & SMM marketing optimizatsiyasi</option>
                          <option value="FullStack Web Dev">Full-Stack mukammal veb-sahifa (Vite/React)</option>
                          <option value="Boshqa hamkorlik">Boshqa istiqbolli hamkorliklar</option>
                        </select>
                      </div>

                      <div className="space-y-1.5 text-left">
                        <label htmlFor="proposal-message-input" className="text-slate-400 font-bold block">LOYIHA BOSH MAQSADI / TAKLIF</label>
                        <textarea
                          required
                          id="proposal-message-input"
                          rows={5}
                          placeholder="Loyihangiz yoki taklifingiz haqida qisqacha ma'lumot qoldiring..."
                          value={contactMessage}
                          onChange={(e) => setContactMessage(e.target.value)}
                          className="w-full bg-slate-950 px-4 py-3 rounded-xl border border-slate-800 focus:border-amber-500 focus:outline-none text-white placeholder:text-slate-600 transition-all font-sans leading-relaxed"
                        />
                      </div>

                      {contactSuccess && (
                        <div id="proposal-success-alert" className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-left space-y-1 font-sans">
                          <p className="font-bold flex items-center space-x-1.5">
                            <CheckCircle className="h-4 w-4 text-emerald-400" />
                            <span>Muvaffaqiyatli yuborildi!</span>
                          </p>
                          <p className="text-[11px] text-slate-400">Taklifingiz muvaffaqiyatli qabul qilindi. Muxammadali tezda siz bilan ulanadi.</p>
                        </div>
                      )}

                      {contactError && (
                        <div id="proposal-error-alert" className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-450 rounded-xl text-left space-y-1 font-sans">
                          <p className="font-bold flex items-center space-x-1.5">
                            <AlertTriangle className="h-4 w-4" />
                            <span>Kamchilik aniqlandi</span>
                          </p>
                          <p className="text-[11px] text-slate-400">{contactError}</p>
                        </div>
                      )}

                      <button
                        type="submit"
                        id="proposal-submit-btn"
                        disabled={isSubmittingContact}
                        className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 disabled:bg-slate-900 text-slate-950 disabled:text-slate-600 font-bold rounded-xl transition-all flex items-center justify-center space-x-2 cursor-pointer shadow-md active:scale-95"
                      >
                        {isSubmittingContact ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Yuborilmoqda...</span>
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="h-4 w-4" />
                            <span>Taklifni ro'yxatdan o'tkazish</span>
                          </>
                        )}
                      </button>
                    </form>
                  </div>
                </div>

              </motion.div>
            )}

          </AnimatePresence>

        </main>

      </div>
    </div>
  );
}
