import React, { useState, useEffect } from 'react';

// Custom CSS for 3D card flipping, premium animations, and glassmorphism styling
const CUSTOM_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;700&display=swap');
  
  body {
    font-family: 'Plus Jakarta Sans', sans-serif;
    background-color: #080A0F;
    color: #F8FAFC;
    overflow-x: hidden;
  }

  /* Custom Scroll.bar */
  ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }
  ::-webkit-scrollbar-track {
    background: #080A0F;
  }
  ::-webkit-scrollbar-thumb {
    background: #1F2937;
    border-radius: 10px;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: #374151;
  }

  /* 3D Card Animation classes */
  .card-3d-container {
    perspective: 1500px;
  }
  .card-3d-inner {
    transition: transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    transform-style: preserve-3d;
    position: relative;
    cursor: pointer;
  }
  .card-3d-inner.flipped {
    transform: rotateY(180deg);
  }
  .card-front, .card-back {
    backface-visibility: hidden;
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }
  .card-back {
    transform: rotateY(180deg);
  }

  /* Glassmorphism styling representing premium Vercel/Linear vibes */
  .glass-card {
    background: rgba(13, 18, 30, 0.45);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.05);
  }

  .glow-accent {
    position: relative;
  }
  .glow-accent::after {
    content: '';
    position: absolute;
    inset: -1px;
    background: linear-gradient(90deg, #65D6AD, #06B6D4);
    border-radius: inherit;
    z-index: -1;
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  .glow-accent:hover::after {
    opacity: 0.15;
  }
`;

const INITIAL_USER = {
  name: "Ardani",
  username: "ardani",
  role: "Mahasiswa Teknik Informatika",
  organization: "HMIF ITERA",
  email: "arifardani819@gmail.com",
  phone: "+62 8xx-xxxx-xxxx",
  github: "72knvm",
  linkedin: "linkedin.com/in/ardani",
  instagram: "instagram.com/ardani",
  portfolio: "ardani.dev",
  publicUrl: "tapid.id/ardani",
  bio: "Mahasiswa Teknik Informatika yang aktif di desain, dokumentasi, pengembangan web, dan publikasi visual."
};

const getInitials = (name) => {
  if (!name) return "UI";
  const parts = name.split(' ');
  if (parts.length > 1) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.substring(0, 2).toUpperCase();
};

const TEMPLATES = [
  {
    id: "dark-card",
    name: "DarkCard",
    badge: "Popular",
    desc: "Bento style premium, gelap elegan dengan penonjolan visual yang kokoh dan minimalis.",
    primaryBg: "bg-[#080A0F]",
    cardBg: "bg-[#111625]/90 border-white/[0.06]",
    textColor: "text-white",
    subColor: "text-slate-400",
    accentBg: "bg-[#65D6AD] text-black",
    accentBorder: "border-[#65D6AD]/50",
    accentColor: "#65D6AD"
  },
  {
    id: "minimal",
    name: "Minimal",
    badge: "Clean",
    desc: "Bersih, tenang, dan profesional dengan berlatar gelap pekat murni dan layout ringkas.",
    primaryBg: "bg-[#030303]",
    cardBg: "bg-[#0E0E0E] border-neutral-800",
    textColor: "text-[#E5E5E5]",
    subColor: "text-neutral-500",
    accentBg: "bg-white text-black",
    accentBorder: "border-neutral-700",
    accentColor: "#FFFFFF"
  },
  {
    id: "launch-folio",
    name: "LaunchFolio",
    badge: "Editorial",
    desc: "Tata letak bergaya majalah digital moderen dengan aksen warna jingga berani.",
    primaryBg: "bg-[#0D0805]",
    cardBg: "bg-[#16110E] border-orange-500/10",
    textColor: "text-orange-50/90",
    subColor: "text-stone-400",
    accentBg: "bg-[#F97316] text-white",
    accentBorder: "border-[#F97316]/30",
    accentColor: "#F97316"
  },
  {
    id: "visual-story",
    name: "VisualStory",
    badge: "Creative",
    desc: "Gaya futuristik cyberpunk dengan warna latar hitam absolut dan aksen cyan menyala.",
    primaryBg: "bg-[#020204]",
    cardBg: "bg-black/80 border-[#06B6D4]/20",
    textColor: "text-neutral-100",
    subColor: "text-cyan-200/50",
    accentBg: "bg-[#06B6D4] text-black shadow-[0_0_15px_rgba(6,182,212,0.5)]",
    accentBorder: "border-[#06B6D4]",
    accentColor: "#06B6D4"
  }
];

const INITIAL_LINKS = [
  { id: "l1", platform: "GitHub", url: "github.com/72knvm", active: true, clicks: 124 },
  { id: "l2", platform: "LinkedIn", url: "linkedin.com/in/ardani", active: true, clicks: 89 },
  { id: "l3", platform: "Email", url: "arifardani819@gmail.com", active: true, clicks: 45 },
  { id: "l4", platform: "Instagram", url: "instagram.com/ardani", active: true, clicks: 112 }
];

const EXPERIENCES = [
  { id: "exp1", role: "Ketua Divisi PDD", org: "HMIF ITERA", period: "2025 - Skrg" },
  { id: "exp2", role: "Staff Pubdok", org: "HMIF ITERA", period: "2024 - 2025" },
  { id: "exp3", role: "Staff Mentor", org: "ARITHMATIC 7.0", period: "2025" }
];

const PROJECTS = [
  { id: "p1", title: "KNIGHTFALL ESCAPE", type: "Game Project" },
  { id: "p2", title: "NIGHT SHIFT", type: "Game Project" }
];

const SKILLS = ["UI/UX Design", "Dokumentasi", "Web Dev", "Publikasi Visual", "Framer", "React"];

const Icons = {
  Overview: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z" />
    </svg>
  ),
  Templates: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
    </svg>
  ),
  Profile: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  Social: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
    </svg>
  ),
  NFC: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 00-3 3z" />
    </svg>
  ),
  QR: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
    </svg>
  ),
  Analytics: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
    </svg>
  ),
  Settings: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  Copy: () => (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
    </svg>
  ),
  External: () => (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  )
};

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [appMode, setAppMode] = useState('desktop'); 
  const [selectedTemplate, setSelectedTemplate] = useState(TEMPLATES[0]);
  const [user, setUser] = useState(INITIAL_USER);
  const [socialLinks, setSocialLinks] = useState(INITIAL_LINKS);
  const [copiedText, setCopiedText] = useState(false);
  const [nfcFlipped, setNfcFlipped] = useState(false);
  
  // Custom states matching image references & interactivity
  const [targetUsersExpanded, setTargetUsersExpanded] = useState(true);
  const [mobileTab, setMobileTab] = useState('overview');

  const publicProfileUrl = `tapid.id/${user.username}`;

  // Simple copy to clipboard handler
  const handleCopy = () => {
    navigator.clipboard.writeText(publicProfileUrl);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CUSTOM_STYLES }} />
      <div className="min-h-screen flex flex-col bg-[#080A0F] text-[#F8FAFC]">
        
        {/* Background Decorative Mesh Gradients */}
        <div className="absolute top-0 left-1/4 w-[45rem] h-[45rem] rounded-full bg-[#65D6AD]/5 filter blur-[100px] pointer-events-none -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-1/4 w-[40rem] h-[40rem] rounded-full bg-cyan-500/5 filter blur-[100px] pointer-events-none translate-y-1/3"></div>

        {/* HEADER CONTROLLERS */}
        <header className="sticky top-0 z-50 bg-[#080A0F]/95 backdrop-blur-md border-b border-white/[0.06] px-5 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 bg-gradient-to-r from-[#65D6AD] to-cyan-500 p-[1.5px] rounded-lg">
              <div className="bg-[#080A0F] px-3 py-1 rounded-[7px] flex items-center justify-center">
                <span className="text-white font-extrabold text-sm tracking-widest">TAP ID</span>
              </div>
            </div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#65D6AD] bg-[#65D6AD]/10 border border-[#65D6AD]/20 px-2 py-0.5 rounded-full">
              SaaS Command Center
            </span>
          </div>

          {/* Presentation Layout Switcher */}
          <div className="flex bg-[#111625] p-1 rounded-xl border border-white/[0.06]">
            <button 
              onClick={() => setAppMode('desktop')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition ${appMode === 'desktop' ? 'bg-[#65D6AD] text-black' : 'text-slate-400 hover:text-white'}`}
            >
              <span>🖥️ Desktop Mode</span>
            </button>
            <button 
              onClick={() => setAppMode('mobile-sim')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition ${appMode === 'mobile-sim' ? 'bg-[#65D6AD] text-black' : 'text-slate-400 hover:text-white'}`}
            >
              <span>📱 Mobile Simulator</span>
            </button>
            <button 
              onClick={() => setAppMode('public-profile')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition ${appMode === 'public-profile' ? 'bg-[#65D6AD] text-black' : 'text-slate-400 hover:text-white'}`}
            >
              <span>🔗 Standalone Profile</span>
            </button>
          </div>

          <div className="flex items-center space-x-2.5">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
            <span className="text-xs font-semibold text-slate-300">{user.name} ({user.organization})</span>
          </div>
        </header>

        {/* CORE WRAPPER */}
        {appMode === 'desktop' ? (
          <div className="flex-1 flex overflow-hidden">
            
            {/* SIDEBAR */}
            <aside className="w-64 bg-[#080A0F] border-r border-white/[0.06] p-5 flex flex-col justify-between shrink-0">
              <div className="space-y-6">
                
                <div className="flex items-center space-x-3 p-3 bg-white/[0.02] border border-white/[0.05] rounded-xl">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#65D6AD] to-cyan-500 flex items-center justify-center font-bold text-black text-xs">
                    {getInitials(user.name)}
                  </div>
                  <div className="overflow-hidden">
                    <h4 className="text-xs font-bold text-white truncate">{user.name}</h4>
                    <p className="text-[10px] text-slate-500 truncate">{user.organization}</p>
                  </div>
                </div>

                {/* Sidebar Menu Items matching reference style exactly */}
                <div className="space-y-5">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-slate-500 font-bold block mb-2 px-1">Platform</span>
                    <nav className="space-y-1">
                      {[
                        { id: 'overview', label: 'Overview', icon: Icons.Overview },
                        { id: 'templates', label: 'Pilih Template', icon: Icons.Templates }
                      ].map((item) => {
                        const IconComp = item.icon;
                        return (
                          <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-xl text-xs font-semibold transition ${
                              activeTab === item.id 
                                ? 'bg-[#65D6AD]/10 text-[#65D6AD] border border-[#65D6AD]/15' 
                                : 'text-slate-400 hover:text-white hover:bg-white/[0.01]'
                            }`}
                          >
                            <IconComp />
                            <span>{item.label}</span>
                          </button>
                        );
                      })}
                    </nav>
                  </div>

                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-slate-500 font-bold block mb-2 px-1">Edit Profile</span>
                    <nav className="space-y-1">
                      {[
                        { id: 'profile', label: 'Edit Profil', icon: Icons.Profile },
                        { id: 'links', label: 'Link Sosial', icon: Icons.Social },
                        { id: 'nfc', label: 'Kartu NFC 3D', icon: Icons.NFC },
                        { id: 'qr', label: 'QR Code', icon: Icons.QR },
                        { id: 'analytics', label: 'Analytics', icon: Icons.Analytics }
                      ].map((item) => {
                        const IconComp = item.icon;
                        return (
                          <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-xl text-xs font-semibold transition ${
                              activeTab === item.id 
                                ? 'bg-[#65D6AD]/10 text-[#65D6AD] border border-[#65D6AD]/15' 
                                : 'text-slate-400 hover:text-white hover:bg-white/[0.01]'
                            }`}
                          >
                            <IconComp />
                            <span>{item.label}</span>
                          </button>
                        );
                      })}
                    </nav>
                  </div>
                </div>

              </div>

              {/* Quick Public Link Card footer */}
              <div className="p-3 bg-white/[0.02] border border-white/[0.05] rounded-xl space-y-2">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Public Profile</span>
                <div className="flex items-center justify-between text-xs font-semibold text-[#65D6AD] hover:underline cursor-pointer" onClick={() => setAppMode('public-profile')}>
                  <span className="truncate">tapid.id/{user.username}</span>
                  <Icons.External />
                </div>
              </div>
            </aside>

            {/* MAIN DYNAMIC CONTENT */}
            <main className="flex-1 bg-[#090D14] overflow-y-auto p-8">
              <div className="max-w-5xl mx-auto space-y-8">

                {/* TOP HEADER BLOCK OF TABS */}
                <div className="flex justify-between items-center">
                  <div>
                    <h1 className="text-xl font-bold text-white tracking-tight">
                      {activeTab === 'overview' && 'Overview'}
                      {activeTab === 'templates' && 'Pilih Template'}
                      {activeTab === 'profile' && 'Profile Editor'}
                      {activeTab === 'links' && 'Tautan Sosial'}
                      {activeTab === 'nfc' && 'Kustomisasi Kartu NFC 3D'}
                      {activeTab === 'qr' && 'QR Generator'}
                      {activeTab === 'analytics' && 'Analytics'}
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">
                      {activeTab === 'overview' && 'Mengacu pada presentasi pitch deck TAP-ID terbaru.'}
                      {activeTab === 'templates' && 'Pilih tampilan tema kartu identitas digital publik terbaik.'}
                      {activeTab === 'profile' && 'Sesuaikan informasi diri, foto, dan universitas.'}
                      {activeTab === 'links' && 'Urutkan dan hubungkan akun digital penting Anda.'}
                      {activeTab === 'nfc' && 'Pratinjau fisik dua sisi kartu premium dengan efek 3D.'}
                      {activeTab === 'qr' && 'Unduh kode QR adaptif beresolusi tinggi.'}
                      {activeTab === 'analytics' && 'Pantau interaksi dan tingkat konversi kunjungan secara real-time.'}
                    </p>
                  </div>

                  <div className="flex space-x-3">
                    <button onClick={handleCopy} className="flex items-center space-x-1.5 text-xs font-bold bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.08] px-4 py-2 rounded-xl transition">
                      <Icons.Copy />
                      <span>{copiedText ? 'Disalin' : 'Salin Link'}</span>
                    </button>
                    <button onClick={() => setAppMode('public-profile')} className="flex items-center space-x-1.5 text-xs font-extrabold bg-[#65D6AD] text-black hover:bg-[#52c29b] px-4 py-2 rounded-xl transition shadow-lg shadow-[#65D6AD]/10">
                      <span>Lihat Profil Publik</span>
                      <Icons.External />
                    </button>
                  </div>
                </div>

                {/* OVERVIEW TAB (PC 1 OVERVIEW) */}
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    
                    {/* HERO BANNER & REALTIME ANALYTICS BLOCK */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      {/* Command Center Title & Description */}
                      <div className="lg:col-span-2 glass-card p-8 rounded-2xl relative overflow-hidden flex flex-col justify-between">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#65D6AD]/10 rounded-full blur-3xl"></div>
                        <div className="space-y-3">
                          <span className="text-[10px] font-bold text-[#65D6AD] tracking-wider uppercase bg-[#65D6AD]/10 border border-[#65D6AD]/20 px-2.5 py-1 rounded-full inline-block">Smart NFC Networking Platform</span>
                          <h2 className="text-3xl font-extrabold text-white leading-tight">
                            Command center <br />
                            <span className="text-slate-400 italic">for every tap.</span>
                          </h2>
                          <p className="text-xs text-slate-400 leading-relaxed max-w-lg">
                            Dashboard ini diselaraskan dengan pitch deck terbaru TAP-ID: kartu nama NFC, profil web dinamis, CV terpisah, lead generation, dan analytics real-time dalam satu pengalaman self-service.
                          </p>
                        </div>

                        <div className="flex space-x-3 mt-8">
                          <button onClick={() => setAppMode('public-profile')} className="bg-[#65D6AD] text-black hover:bg-[#52c29b] font-bold text-xs px-4 py-2.5 rounded-xl transition">Lihat profil publik</button>
                          <button onClick={() => setActiveTab('templates')} className="bg-white/5 hover:bg-white/10 text-white font-bold text-xs px-4 py-2.5 rounded-xl border border-white/10 transition">Pilih template</button>
                        </div>
                      </div>

                      {/* Realtime Analytics Card */}
                      <div className="glass-card p-6 rounded-2xl flex flex-col justify-between border-white/[0.08]">
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-xs font-bold text-slate-400">Realtime Analytics</span>
                            <span className="text-[10px] bg-emerald-500/15 text-emerald-400 font-bold px-2 py-0.5 rounded-full">+24%</span>
                          </div>
                          <h3 className="text-2xl font-black text-white">1,284</h3>
                          <p className="text-[10px] text-slate-500">Profile Views</p>
                        </div>

                        {/* Analytics Visualization details */}
                        <div className="space-y-4 mt-6">
                          <div className="space-y-1.5">
                            <div className="flex justify-between text-[10px] font-semibold text-slate-400">
                              <span>Profile Views</span>
                              <span>82%</span>
                            </div>
                            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-[#65D6AD] h-full rounded-full" style={{ width: '82%' }}></div>
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <div className="flex justify-between text-[10px] font-semibold text-slate-400">
                              <span>Contact Saved</span>
                              <span>61%</span>
                            </div>
                            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-cyan-400 h-full rounded-full" style={{ width: '61%' }}></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* HIGH-IMPACT STATS GRID */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[
                        { val: '58K+', label: 'Target Market', desc: 'Target individu akademik Lampung, UNILA + ITERA.' },
                        { val: '90%', label: 'Interest Rate', desc: 'Interest rate dari validasi Product-Market Fit.' },
                        { val: '4.65/5', label: 'Urgency Score', desc: 'Urgency score untuk profesionalitas kartu NFC.' },
                        { val: 'Zero Waste', label: 'Sustainable', desc: 'Satu kartu untuk update data berkali-kali tanpa cetak ulang.' }
                      ].map((st, i) => (
                        <div key={i} className="glass-card p-5 rounded-xl border border-white/[0.05] space-y-1.5">
                          <span className="text-[9px] uppercase tracking-wider text-emerald-400 font-bold">Key Indicator</span>
                          <h4 className="text-xl font-black text-white">{st.val}</h4>
                          <div className="text-xs font-bold text-slate-300">{st.label}</div>
                          <p className="text-[10px] text-slate-400 leading-normal">{st.desc}</p>
                        </div>
                      ))}
                    </div>

                    {/* MVP V1.0 FOCUS, TARGET USER & EXPERIMENT TRACK */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      
                      {/* MVP v1.0 Focus */}
                      <div className="lg:col-span-2 glass-card p-6 rounded-2xl space-y-5">
                        <div className="flex justify-between items-center">
                          <h4 className="text-xs font-black tracking-wider uppercase text-slate-400">MVP v1.0 Focus</h4>
                          <span className="text-[9px] bg-[#65D6AD]/10 text-[#65D6AD] font-bold px-2 py-0.5 rounded-full">Pitch Deck Update</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {[
                            { title: 'One-Tap Connection', text: 'Auto-save .vcf instan ke buku telepon lewat tap NFC.', emoji: '⚡' },
                            { title: 'Web Profile Dinamis', text: 'Portofolio visual yang selalu up-to-date.', emoji: '🌐' },
                            { title: 'Separate CV Tab', text: 'Dokumen formal terpisah untuk kebutuhan rekrutmen.', emoji: '📄' },
                            { title: 'Lead Generation', text: 'Tukar kontak dan simpan relasi langsung ke dashboard.', emoji: '👥' }
                          ].map((mvp, idx) => (
                            <div key={idx} className="p-4 rounded-xl bg-white/[0.01] border border-white/[0.04] flex items-start space-x-3">
                              <span className="text-lg">{mvp.emoji}</span>
                              <div className="space-y-1">
                                <h5 className="text-xs font-bold text-white">{mvp.title}</h5>
                                <p className="text-[10px] text-slate-400 leading-relaxed">{mvp.text}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Target User & Experiment Track */}
                      <div className="space-y-4">
                        
                        {/* Target User panel */}
                        <div className="glass-card p-5 rounded-2xl border border-white/[0.06] space-y-3">
                          <div className="flex justify-between items-center">
                            <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider">Target User</h4>
                            <span className="text-[9px] text-[#65D6AD] font-bold bg-[#65D6AD]/10 px-2 py-0.5 rounded-full">Lampung First</span>
                          </div>
                          <ul className="space-y-2 text-[10px] text-slate-300 font-medium">
                            <li className="flex justify-between"><span>Mahasiswa tingkat akhir</span> <span className="text-slate-500">Job seeker</span></li>
                            <li className="flex justify-between"><span>Pengurus BEM, HIMA, UKM</span> <span className="text-slate-500">Campus org</span></li>
                            <li className="flex justify-between"><span>Dosen dan akademisi</span> <span className="text-slate-500">Conference</span></li>
                            <li className="flex justify-between"><span>Profesional muda dan dev</span> <span className="text-slate-500">Networking</span></li>
                            <li className="flex justify-between"><span>Event organizer & bisnis</span> <span className="text-slate-500">Events</span></li>
                          </ul>
                        </div>

                        {/* Experiment Track panel */}
                        <div className="glass-card p-5 rounded-2xl border border-white/[0.06] space-y-3">
                          <div className="flex justify-between items-center">
                            <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider">Experiment Track</h4>
                            <span className="text-[9px] text-cyan-400 font-bold bg-cyan-500/10 px-2 py-0.5 rounded-full">Validation</span>
                          </div>
                          <div className="space-y-2 text-[10px]">
                            <div className="flex justify-between"><span className="text-slate-300">Discovery</span> <span className="text-slate-500">Interview, survey</span></div>
                            <div className="flex justify-between"><span className="text-slate-300">Smoke Test</span> <span className="text-slate-500">Landing page waitlist</span></div>
                            <div className="flex justify-between"><span className="text-slate-300">Prototype</span> <span className="text-slate-500">Uji kartu NFC fisik</span></div>
                            <div className="flex justify-between"><span className="text-slate-300">Pricing</span> <span className="text-slate-500">Willingness to pay</span></div>
                          </div>
                        </div>

                      </div>

                    </div>

                  </div>
                )}

                {/* TEMPLATE PICKER (PC 2 CHOOSE TEMPLATE) */}
                {activeTab === 'templates' && (
                  <div className="space-y-6">
                    
                    {/* Grid of Templates */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {TEMPLATES.map((tmpl) => (
                        <div 
                          key={tmpl.id}
                          onClick={() => setSelectedTemplate(tmpl)}
                          className={`glass-card p-6 rounded-2xl cursor-pointer border transition-all ${
                            selectedTemplate.id === tmpl.id 
                              ? 'border-[#65D6AD] bg-white/[0.04] shadow-[0_8px_30px_rgba(101,214,173,0.1)]' 
                              : 'border-white/[0.06] hover:border-white/10 hover:bg-white/[0.01]'
                          }`}
                        >
                          <div className="space-y-4">
                            <div className="flex items-center justify-between">
                              <h3 className="text-sm font-bold text-white">{tmpl.name}</h3>
                              <span className="text-[9px] bg-white/5 border border-white/10 px-2 py-0.5 rounded-full text-[#65D6AD] font-semibold">{tmpl.badge}</span>
                            </div>
                            <p className="text-xs text-slate-400 leading-relaxed">{tmpl.desc}</p>
                            
                            {/* Live representation dots of primaryBg */}
                            <div className="flex items-center space-x-2.5 pt-2">
                              <span className="text-[10px] text-slate-500">Primary Color:</span>
                              <span className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: tmpl.accentColor }}></span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Active template status bar matching reference */}
                    <div className="glass-card p-4 rounded-xl flex items-center justify-between border-white/[0.08]">
                      <div className="flex items-center space-x-3">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#65D6AD] animate-pulse"></span>
                        <span className="text-xs font-bold text-white">
                          Template aktif: <span className="text-[#65D6AD]">{selectedTemplate.name}</span>
                        </span>
                        <span className="text-[10px] text-slate-500 hidden sm:inline-block">
                          | Field aktif: Profil • Badge • Statistik • Skill Highlight • Proyek • Pengalaman
                        </span>
                      </div>

                      <div className="flex space-x-3">
                        <button onClick={() => setAppMode('public-profile')} className="text-xs font-bold text-slate-300 hover:text-white px-3 py-1.5 rounded-lg transition">Lihat profil publik</button>
                        <button onClick={() => setActiveTab('profile')} className="bg-[#65D6AD] text-black hover:bg-[#52c29b] text-xs font-bold px-4 py-1.5 rounded-lg transition">Mulai edit</button>
                      </div>
                    </div>

                  </div>
                )}

                {/* PROFILE EDITOR */}
                {activeTab === 'profile' && (
                  <div className="glass-card p-6 rounded-2xl border border-white/[0.08] space-y-6">
                    <h3 className="text-xs font-black uppercase text-[#65D6AD] tracking-wider">Identitas Pengguna</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1.5">Nama Lengkap</label>
                        <input 
                          type="text" 
                          value={user.name} 
                          onChange={(e) => setUser({...user, name: e.target.value})}
                          className="w-full bg-[#080A0F] border border-white/[0.08] focus:border-[#65D6AD]/40 focus:outline-none rounded-xl p-2.5 text-xs text-white" 
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1.5">Universitas / Organisasi</label>
                        <input 
                          type="text" 
                          value={user.organization} 
                          onChange={(e) => setUser({...user, organization: e.target.value})}
                          className="w-full bg-[#080A0F] border border-white/[0.08] focus:border-[#65D6AD]/40 focus:outline-none rounded-xl p-2.5 text-xs text-white" 
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1.5">Username (Tautan Publik)</label>
                        <input 
                          type="text" 
                          value={user.username} 
                          onChange={(e) => setUser({...user, username: e.target.value})}
                          className="w-full bg-[#080A0F] border border-white/[0.08] focus:border-[#65D6AD]/40 focus:outline-none rounded-xl p-2.5 text-xs text-white" 
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1.5">Peran / Profesi</label>
                        <input 
                          type="text" 
                          value={user.role} 
                          onChange={(e) => setUser({...user, role: e.target.value})}
                          className="w-full bg-[#080A0F] border border-white/[0.08] focus:border-[#65D6AD]/40 focus:outline-none rounded-xl p-2.5 text-xs text-white" 
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1.5">Alamat Email Publik</label>
                        <input 
                          type="email" 
                          value={user.email} 
                          onChange={(e) => setUser({...user, email: e.target.value})}
                          className="w-full bg-[#080A0F] border border-white/[0.08] focus:border-[#65D6AD]/40 focus:outline-none rounded-xl p-2.5 text-xs text-white" 
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1.5">Nomor Telepon</label>
                        <input 
                          type="text" 
                          value={user.phone} 
                          onChange={(e) => setUser({...user, phone: e.target.value})}
                          className="w-full bg-[#080A0F] border border-white/[0.08] focus:border-[#65D6AD]/40 focus:outline-none rounded-xl p-2.5 text-xs text-white" 
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1.5">Biografi Ringkas</label>
                      <textarea 
                        rows="3" 
                        value={user.bio} 
                        onChange={(e) => setUser({...user, bio: e.target.value})}
                        className="w-full bg-[#080A0F] border border-white/[0.08] focus:border-[#65D6AD]/40 focus:outline-none rounded-xl p-2.5 text-xs text-white resize-none"
                      ></textarea>
                    </div>

                    <button className="bg-[#65D6AD] text-black hover:bg-[#52c29b] font-bold text-xs px-5 py-2.5 rounded-xl transition">Simpan Perubahan</button>
                  </div>
                )}

                {/* SOCIAL LINKS */}
                {activeTab === 'links' && (
                  <div className="glass-card p-6 rounded-2xl border border-white/[0.08] space-y-6">
                    <h3 className="text-xs font-black uppercase text-[#65D6AD] tracking-wider">Manajemen Link Sosial</h3>

                    <div className="space-y-3">
                      {socialLinks.map((link) => (
                        <div key={link.id} className="flex items-center justify-between p-3.5 bg-white/[0.01] border border-white/[0.05] rounded-xl">
                          <div className="w-1/2">
                            <h4 className="text-xs font-bold text-white">{link.platform}</h4>
                            <input 
                              type="text" 
                              value={link.url} 
                              onChange={(e) => setSocialLinks(socialLinks.map(l => l.id === link.id ? {...l, url: e.target.value} : l))}
                              className="text-[10px] text-slate-400 bg-transparent border-b border-transparent focus:border-[#65D6AD]/40 focus:outline-none w-full pt-1"
                            />
                          </div>
                          
                          <div className="flex items-center space-x-3">
                            <span className="text-[10px] text-slate-400 bg-white/5 px-2 py-0.5 rounded-md font-mono">{link.clicks} clicks</span>
                            <button 
                              onClick={() => {
                                setSocialLinks(socialLinks.map(l => l.id === link.id ? {...l, active: !l.active} : l));
                              }}
                              className={`text-[9px] font-bold px-2 py-1 rounded-lg border transition ${
                                link.active ? 'border-[#65D6AD]/20 text-[#65D6AD] bg-[#65D6AD]/5' : 'border-white/10 text-slate-500'
                              }`}
                            >
                              {link.active ? 'Tampil' : 'Sembunyi'}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* NFC CARD 3D */}
                {activeTab === 'nfc' && (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    
                    {/* Interactive Card Stage */}
                    <div className="lg:col-span-2 glass-card p-8 rounded-2xl flex flex-col items-center justify-center space-y-6">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Klik Kartu Untuk Memutar Dua Sisi</span>
                      
                      <div className="card-3d-container w-full max-w-[380px] h-[220px]" onClick={() => setNfcFlipped(!nfcFlipped)}>
                        <div className={`card-3d-inner w-full h-full duration-700 ${nfcFlipped ? 'flipped' : ''}`}>
                          
                          {/* FRONT SISI */}
                          <div className="card-front w-full h-full rounded-2xl p-6 bg-gradient-to-br from-[#121620] to-[#080A0F] flex flex-col justify-between shadow-2xl border border-white/[0.12] overflow-hidden">
                            <div className="flex justify-between items-start">
                              <span className="text-white font-extrabold text-xs tracking-widest bg-white/5 px-2.5 py-1 rounded-lg">TAP ID</span>
                              {/* Contactless Emblem */}
                              <svg className="w-5 h-5 text-[#65D6AD]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                              </svg>
                            </div>

                            <div className="space-y-0.5">
                              <h3 className="text-lg font-black text-white">{user.name}</h3>
                              <p className="text-xs font-bold text-[#65D6AD]">{user.organization}</p>
                            </div>

                            <div className="flex justify-between items-center text-[9px] text-slate-500 uppercase tracking-widest font-mono">
                              <span>Digital Identity Card</span>
                              <span>NFC Enabled</span>
                            </div>
                          </div>

                          {/* BACK SISI */}
                          <div className="card-back w-full h-full rounded-2xl p-6 bg-gradient-to-br from-[#0B0F19] to-[#03050A] flex justify-between items-center shadow-2xl border border-white/[0.12] overflow-hidden">
                            {/* Sisi Kiri: Kontak */}
                            <div className="space-y-1.5 text-left text-white max-w-[190px]">
                              <h4 className="text-xs font-black">{user.name}</h4>
                              <div className="space-y-0.5 text-[8px] text-slate-400 font-mono">
                                <p className="truncate">{user.email}</p>
                                <p>{user.phone}</p>
                                <p className="truncate">{socialLinks.find(l => l.platform === 'LinkedIn')?.url || user.linkedin}</p>
                                <p className="truncate text-[#65D6AD]">{socialLinks.find(l => l.platform === 'GitHub')?.url || user.github}</p>
                              </div>
                              <span className="text-[7px] text-slate-500 uppercase block pt-2">Scan or tap to connect</span>
                            </div>

                            {/* Sisi Kanan: QR Code */}
                            <div className="bg-white p-2 rounded-xl flex items-center justify-center shrink-0">
                              <svg className="w-14 h-14 text-black" viewBox="0 0 100 100">
                                <rect width="25" height="25" fill="black"/>
                                <rect x="75" width="25" height="25" fill="black"/>
                                <rect y="75" width="25" height="25" fill="black"/>
                                <rect x="25" y="25" width="10" height="10" fill="black"/>
                                <rect x="65" y="65" width="10" height="10" fill="black"/>
                                <rect x="50" y="30" width="15" height="15" fill="black"/>
                              </svg>
                            </div>
                          </div>

                        </div>
                      </div>

                      <button 
                        onClick={() => setNfcFlipped(!nfcFlipped)}
                        className="bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold text-xs px-4 py-2 rounded-xl transition"
                      >
                        Putar Kartu
                      </button>
                    </div>

                    {/* Kustomisasi Sederhana */}
                    <div className="glass-card p-6 rounded-2xl border border-white/[0.08] space-y-4">
                      <h4 className="text-xs font-bold text-slate-300 uppercase">Spesifikasi Kartu</h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        Kartu fisik menggunakan material PVC premium hitam pekat doff (*matte black*) dengan tekstur halus. Dilengkapi cip NFC NTAG213 dan grafir laser QR presisi tinggi di bagian belakang.
                      </p>
                      <button className="w-full bg-[#65D6AD] text-black font-extrabold text-xs py-2.5 rounded-xl hover:bg-[#52c29b] transition">
                        Pesan Kartu Fisik
                      </button>
                    </div>

                  </div>
                )}

                {/* ANALYTICS DETAILED */}
                {activeTab === 'analytics' && (
                  <div className="glass-card p-6 rounded-2xl space-y-6">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Distribusi Kunjungan</h3>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-[#080A0F] p-4 rounded-xl text-center">
                        <span className="text-[10px] text-slate-500 block">NFC Taps</span>
                        <span className="text-lg font-black text-white">128</span>
                      </div>
                      <div className="bg-[#080A0F] p-4 rounded-xl text-center">
                        <span className="text-[10px] text-slate-500 block">QR Scans</span>
                        <span className="text-lg font-black text-white">542</span>
                      </div>
                      <div className="bg-[#080A0F] p-4 rounded-xl text-center">
                        <span className="text-[10px] text-slate-500 block">Direct URL</span>
                        <span className="text-lg font-black text-[#65D6AD]">614</span>
                      </div>
                    </div>
                  </div>
                )}

              </div>
            </main>
          </div>
        ) : appMode === 'mobile-sim' ? (
          <div className="flex-1 flex items-center justify-center p-8 bg-[#090D14] overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full justify-items-center">
              
              {/* 1. SCREEN HP - INTERACTIVE */}
              <div className="flex flex-col items-center space-y-2">
                <span className="text-xs font-bold text-slate-400 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">HP - Editor & Overview</span>
                <div className="w-[280px] h-[520px] rounded-[36px] border-[10px] border-slate-800 bg-[#080A0F] relative overflow-hidden flex flex-col shadow-2xl">
                  
                  {/* iPhone Notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-4.5 bg-slate-800 rounded-b-xl z-20 flex items-center justify-center">
                    <div className="w-10 h-1 bg-slate-900 rounded-full"></div>
                  </div>

                  {/* Mobile App Header */}
                  <div className="p-4 pt-7 flex items-center justify-between border-b border-white/[0.05] shrink-0">
                    <span className="font-extrabold text-xs text-[#65D6AD] tracking-widest">TAP ID</span>
                    <div className="flex items-center space-x-2">
                      <span className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center text-[9px]">🔔</span>
                      <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-[#65D6AD] to-cyan-500 flex items-center justify-center font-bold text-black text-[9px]">{getInitials(user.name)}</div>
                    </div>
                  </div>

                  {/* Mobile Scrollable Body Content */}
                  <div className="flex-1 p-3 overflow-y-auto space-y-4 text-left">
                    
                    {mobileTab === 'overview' && (
                      <>
                        {/* Greeting Block */}
                        <div>
                          <h3 className="text-sm font-bold text-white">Hi, {user.name}</h3>
                          <p className="text-[10px] text-slate-500">Selamat datang kembali!</p>
                        </div>

                        {/* Realtime Analytics Card */}
                        <div className="p-3 bg-white/[0.02] border border-white/[0.05] rounded-xl space-y-3">
                          <div>
                            <div className="flex justify-between items-center">
                              <span className="text-[10px] text-slate-400 font-bold">Realtime Analytics</span>
                              <span className="text-[8px] bg-emerald-500/10 text-emerald-400 font-extrabold px-1.5 py-0.5 rounded">+24%</span>
                            </div>
                            <h4 className="text-lg font-black text-white mt-1">1,284</h4>
                            <p className="text-[9px] text-slate-500">Profile Views</p>
                          </div>
                          
                          <div className="space-y-1.5">
                            <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                              <div className="bg-[#65D6AD] h-full" style={{ width: '82%' }}></div>
                            </div>
                            <div className="flex justify-between text-[8px] text-slate-500 font-bold">
                              <span>Contact Saved</span>
                              <span>61%</span>
                            </div>
                          </div>
                        </div>

                        {/* High Impact Stats Mini Grid */}
                        <div className="grid grid-cols-2 gap-2">
                          <div className="p-2 bg-white/[0.01] border border-white/[0.04] rounded-lg">
                            <span className="text-[9px] font-black text-[#65D6AD]">58K+</span>
                            <p className="text-[8px] text-slate-400">Target Market</p>
                          </div>
                          <div className="p-2 bg-white/[0.01] border border-white/[0.04] rounded-lg">
                            <span className="text-[9px] font-black text-cyan-400">90%</span>
                            <p className="text-[8px] text-slate-400">Interest Rate</p>
                          </div>
                          <div className="p-2 bg-white/[0.01] border border-white/[0.04] rounded-lg">
                            <span className="text-[9px] font-black text-amber-400">4.65/5</span>
                            <p className="text-[8px] text-slate-400">Urgency Score</p>
                          </div>
                          <div className="p-2 bg-white/[0.01] border border-white/[0.04] rounded-lg">
                            <span className="text-[9px] font-black text-purple-400">Zero Waste</span>
                            <p className="text-[8px] text-slate-400">Sustainable</p>
                          </div>
                        </div>

                        {/* MVP v1.0 Focus Scroll Block */}
                        <div className="space-y-2">
                          <span className="text-[9px] uppercase tracking-wider text-slate-500 font-black block">MVP v1.0 Focus</span>
                          <div className="space-y-1.5">
                            {[
                              { title: 'One-Tap Connection', sub: 'Auto-save .vcf via NFC' },
                              { title: 'Web Profile Dinamis', sub: 'Portofolio up-to-date' },
                              { title: 'Separate CV Tab', sub: 'Formal resume ready' }
                            ].map((item, i) => (
                              <div key={i} className="p-2 bg-white/[0.02] border border-white/[0.05] rounded-lg flex justify-between items-center">
                                <div>
                                  <h5 className="text-[9px] font-bold text-white">{item.title}</h5>
                                  <p className="text-[8px] text-slate-500">{item.sub}</p>
                                </div>
                                <span className="text-[10px]">✨</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Target User Collapsible Panel */}
                        <div className="space-y-2">
                          <button 
                            onClick={() => setTargetUsersExpanded(!targetUsersExpanded)}
                            className="w-full flex justify-between items-center text-[9px] text-slate-500 font-black uppercase tracking-wider"
                          >
                            <span>Target User</span>
                            <span>{targetUsersExpanded ? '▲' : '▼'}</span>
                          </button>
                          {targetUsersExpanded && (
                            <div className="space-y-1 bg-white/[0.01] border border-white/[0.04] p-2 rounded-lg text-[9px] text-slate-300">
                              <div className="flex justify-between"><span>Job seeker</span> <span className="text-[#65D6AD]">Active</span></div>
                              <div className="flex justify-between"><span>Campus org</span> <span className="text-slate-500">HMIF</span></div>
                              <div className="flex justify-between"><span>Conference</span> <span className="text-slate-500">Lampung</span></div>
                            </div>
                          )}
                        </div>
                      </>
                    )}

                    {mobileTab === 'template' && (
                      <div className="space-y-3">
                        <h3 className="text-sm font-bold text-white mb-2">Pilih Template</h3>
                        <div className="grid grid-cols-1 gap-3">
                          {TEMPLATES.map((tmpl) => (
                            <div 
                              key={tmpl.id}
                              onClick={() => setSelectedTemplate(tmpl)}
                              className={`p-3 rounded-xl border cursor-pointer transition ${selectedTemplate.id === tmpl.id ? 'border-[#65D6AD] bg-[#65D6AD]/10' : 'border-white/10 bg-white/5 hover:bg-white/10'}`}
                            >
                              <div className="flex justify-between items-center">
                                <span className="text-xs font-bold text-white">{tmpl.name}</span>
                                {selectedTemplate.id === tmpl.id && <span className="text-[10px]">✅</span>}
                              </div>
                              <p className="text-[9px] text-slate-400 mt-1 line-clamp-1">{tmpl.desc}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {mobileTab === 'profil' && (
                      <div className="space-y-4">
                        <h3 className="text-sm font-bold text-white">Edit Profil</h3>
                        <div className="space-y-3">
                          <div>
                            <label className="block text-[9px] font-bold text-slate-400 mb-1">Nama Lengkap</label>
                            <input type="text" value={user.name} onChange={e => setUser({...user, name: e.target.value})} className="w-full bg-[#080A0F] border border-white/[0.08] rounded-lg p-2 text-xs text-white focus:border-[#65D6AD]/40 focus:outline-none" />
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-slate-400 mb-1">Peran / Profesi</label>
                            <input type="text" value={user.role} onChange={e => setUser({...user, role: e.target.value})} className="w-full bg-[#080A0F] border border-white/[0.08] rounded-lg p-2 text-xs text-white focus:border-[#65D6AD]/40 focus:outline-none" />
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-slate-400 mb-1">Universitas / Organisasi</label>
                            <input type="text" value={user.organization} onChange={e => setUser({...user, organization: e.target.value})} className="w-full bg-[#080A0F] border border-white/[0.08] rounded-lg p-2 text-xs text-white focus:border-[#65D6AD]/40 focus:outline-none" />
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-slate-400 mb-1">Biografi</label>
                            <textarea rows="3" value={user.bio} onChange={e => setUser({...user, bio: e.target.value})} className="w-full bg-[#080A0F] border border-white/[0.08] rounded-lg p-2 text-xs text-white focus:border-[#65D6AD]/40 focus:outline-none resize-none"></textarea>
                          </div>
                        </div>
                      </div>
                    )}

                    {mobileTab === 'proyek' && (
                      <div className="space-y-3">
                         <h3 className="text-sm font-bold text-white mb-2">Proyek & Keahlian</h3>
                         <div className="space-y-2">
                           {PROJECTS.map(pj => (
                             <div key={pj.id} className="p-2.5 bg-white/5 rounded-lg border border-white/10 flex justify-between items-center">
                               <span className="text-xs font-bold text-white">{pj.title}</span>
                               <span className="text-[8px] text-[#65D6AD] bg-[#65D6AD]/10 px-1.5 py-0.5 rounded">{pj.type}</span>
                             </div>
                           ))}
                         </div>
                      </div>
                    )}

                  </div>

                  {/* Mobile Bottom Navigation (Interactive) */}
                  <div className="p-3 border-t border-white/[0.05] flex justify-around bg-[#080A0F] z-10 shrink-0 text-[10px]">
                    <button onClick={() => setMobileTab('overview')} className={`${mobileTab === 'overview' ? 'text-[#65D6AD]' : 'text-slate-500'} font-extrabold flex flex-col items-center hover:scale-105 transition-all`}>
                      <span>🏠</span> <span className="text-[7px] mt-1">Overview</span>
                    </button>
                    <button onClick={() => setMobileTab('template')} className={`${mobileTab === 'template' ? 'text-[#65D6AD]' : 'text-slate-500'} font-extrabold flex flex-col items-center hover:scale-105 transition-all`}>
                      <span>🎨</span> <span className="text-[7px] mt-1">Template</span>
                    </button>
                    <button onClick={() => setMobileTab('profil')} className={`${mobileTab === 'profil' ? 'text-[#65D6AD]' : 'text-slate-500'} font-extrabold flex flex-col items-center hover:scale-105 transition-all`}>
                      <span>👤</span> <span className="text-[7px] mt-1">Profil</span>
                    </button>
                    <button onClick={() => setMobileTab('proyek')} className={`${mobileTab === 'proyek' ? 'text-[#65D6AD]' : 'text-slate-500'} font-extrabold flex flex-col items-center hover:scale-105 transition-all`}>
                      <span>📊</span> <span className="text-[7px] mt-1">Proyek</span>
                    </button>
                  </div>

                </div>
              </div>

              {/* 2. SCREEN HP - HASIL PROFIL PUBLIK */}
              <div className="flex flex-col items-center space-y-2">
                <span className="text-xs font-bold text-slate-400 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">HP - Hasil Profil Publik</span>
                <div className="w-[280px] h-[520px] rounded-[36px] border-[10px] border-slate-800 bg-[#080A0F] relative overflow-hidden flex flex-col shadow-2xl">
                  
                  {/* iPhone Notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-4.5 bg-slate-800 rounded-b-xl z-20 flex items-center justify-center">
                    <div className="w-10 h-1 bg-slate-900 rounded-full"></div>
                  </div>

                  {/* URL Web Browser Bar at the top */}
                  <div className="pt-7 pb-2 px-3 bg-black/40 border-b border-white/[0.05] flex items-center justify-between shrink-0">
                    <span className="text-[8px] text-slate-500 truncate">tap-id.com/{user.username}</span>
                    <button onClick={handleCopy} className="text-[8px] text-[#65D6AD] font-bold uppercase tracking-wider flex items-center space-x-1 bg-[#65D6AD]/10 px-1.5 py-0.5 rounded">
                      <span>Salin</span>
                    </button>
                  </div>

                  {/* Public Profile Viewport Content */}
                  <div className={`flex-1 overflow-y-auto p-4 space-y-4 text-left ${selectedTemplate.primaryBg} ${selectedTemplate.textColor}`}>
                    
                    {/* User Avatar with online badge */}
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#65D6AD] to-cyan-500 p-[1.5px]">
                          <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center text-sm font-bold text-white">{getInitials(user.name)}</div>
                        </div>
                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-[#080A0F] rounded-full"></span>
                      </div>

                      <div>
                        <h3 className="text-sm font-black tracking-tight">{user.name}</h3>
                        <p className="text-[9px] text-slate-400 uppercase tracking-wider font-bold">{user.role}</p>
                        <div className="flex items-center space-x-1.5 mt-0.5">
                          <span className="text-[8px] bg-[#65D6AD]/10 text-[#65D6AD] px-1 rounded font-bold">{user.organization}</span>
                          <span className="text-[8px] text-slate-500">Bandar Lampung, ID</span>
                        </div>
                      </div>
                    </div>

                    {/* Email & Phone Block */}
                    <div className="p-2 rounded-xl bg-white/[0.02] border border-white/[0.04] text-[8px] space-y-0.5 font-mono">
                      <p className="text-slate-400">📧 {user.email}</p>
                      <p className="text-slate-400">📞 {user.phone}</p>
                    </div>

                    {/* Buttons */}
                    <div className="flex space-x-2">
                      <button className="flex-1 bg-[#65D6AD] text-black font-extrabold text-[9px] py-2 rounded-xl">Simpan kontak</button>
                      <button className="flex-1 bg-white/5 border border-white/10 text-white font-extrabold text-[9px] py-2 rounded-xl">Lihat CV</button>
                    </div>

                    {/* Metrics Block */}
                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-white/[0.01] border border-white/[0.05] p-2 rounded-lg text-center">
                        <span className="text-[9px] font-black text-[#65D6AD] block">5+</span>
                        <span className="text-[7px] text-slate-500 block leading-tight">Proyek Selesai</span>
                      </div>
                      <div className="bg-white/[0.01] border border-white/[0.05] p-2 rounded-lg text-center">
                        <span className="text-[9px] font-black text-cyan-400 block">3</span>
                        <span className="text-[7px] text-slate-500 block leading-tight">Pengalaman Aktif</span>
                      </div>
                      <div className="bg-white/[0.01] border border-white/[0.05] p-2 rounded-lg text-center">
                        <span className="text-[9px] font-black text-amber-400 block">2+ Thn</span>
                        <span className="text-[7px] text-slate-500 block leading-tight">Coding</span>
                      </div>
                    </div>

                    {/* Skills Tag Pills */}
                    <div className="space-y-1.5">
                      <span className="text-[8px] text-slate-500 font-extrabold uppercase">Skills & Tools</span>
                      <div className="flex flex-wrap gap-1">
                        {SKILLS.map((sk) => (
                          <span key={sk} className="text-[8px] bg-white/5 border border-white/10 px-2 py-0.5 rounded-full text-slate-300 font-medium">
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Projects list */}
                    <div className="space-y-2">
                      <span className="text-[8px] text-slate-500 font-extrabold uppercase">Projects</span>
                      <div className="grid grid-cols-2 gap-2">
                        {PROJECTS.map((pj) => (
                          <div key={pj.id} className="p-2 bg-[#111625]/60 border border-white/[0.06] rounded-xl space-y-0.5">
                            <h4 className="text-[9px] font-black text-white truncate">{pj.title}</h4>
                            <span className="text-[7px] text-[#65D6AD] font-bold block">{pj.type}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Experience Timeline */}
                    <div className="space-y-2">
                      <span className="text-[8px] text-slate-500 font-extrabold uppercase">Experience</span>
                      <div className="space-y-2 pl-1.5 border-l border-white/5">
                        {EXPERIENCES.map((exp) => (
                          <div key={exp.id} className="relative pl-3">
                            <div className="absolute left-[-11px] top-1.5 w-1.5 h-1.5 rounded-full bg-[#65D6AD]"></div>
                            <div className="flex justify-between text-[8px] font-bold text-white">
                              <span>{exp.role}</span>
                              <span className="text-slate-500">{exp.period}</span>
                            </div>
                            <p className="text-[8px] text-slate-400">{exp.org}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom NFC active info block */}
                    <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-between text-[8px]">
                      <div className="flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        <span className="text-emerald-400 font-bold">NFC aktif</span>
                      </div>
                      <span className="text-slate-500 text-[7px]">Tap untuk simpan kontak</span>
                    </div>

                  </div>

                </div>
              </div>

            </div>
          </div>
        ) : (
          /* STANDALONE PUBLIC PROFILE */
          <div className={`flex-1 flex flex-col justify-between items-center px-4 py-16 relative min-h-screen ${selectedTemplate.primaryBg} ${selectedTemplate.textColor}`}>
            <div className="absolute top-0 left-0 right-0 h-96 bg-radial-spotlight opacity-10 pointer-events-none"></div>

            {/* Nav Header */}
            <div className="w-full max-w-md flex justify-between items-center z-10 mb-8">
              <span className="text-xs font-bold tracking-widest bg-white/5 px-3 py-1 rounded-lg">TAP ID</span>
              <button 
                onClick={() => setAppMode('desktop')}
                className="text-[10px] font-extrabold bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-1.5 rounded-xl transition"
              >
                Kembali ke Dashboard
              </button>
            </div>

            {/* Bio & Details */}
            <div className="w-full max-w-md text-center flex flex-col items-center space-y-6 z-10">
              <div className="relative group">
                <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#65D6AD] to-cyan-500 blur-md opacity-30 group-hover:opacity-50 transition duration-500"></div>
                <div className="w-24 h-24 rounded-full bg-slate-900 border-2 border-white/20 relative flex items-center justify-center text-3xl font-bold text-white z-10">
                  {getInitials(user.name)}
                </div>
              </div>

              <div className="space-y-1.5">
                <h1 className="text-2xl font-black tracking-tight">{user.name}</h1>
                <span className="text-xs font-bold px-3 py-0.5 bg-white/5 border border-white/10 rounded-full text-[#65D6AD] tracking-wider uppercase">
                  {user.organization}
                </span>
              </div>

              <p className={`text-xs leading-relaxed max-w-xs font-semibold ${selectedTemplate.subColor}`}>
                {user.bio}
              </p>

              {/* Social Accounts list */}
              <div className="w-full space-y-2.5">
                {socialLinks.filter(l => l.active).map((link) => (
                  <a 
                    key={link.id} 
                    href={`https://${link.url}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-between p-4 rounded-xl text-xs font-bold ${selectedTemplate.cardBg} border shadow-lg hover:scale-[1.01] transition-all`}
                  >
                    <span className="flex items-center space-x-3">
                      <span className="text-slate-400">🔗</span>
                      <span>{link.platform}</span>
                    </span>
                    <Icons.External />
                  </a>
                ))}
              </div>

              {/* Actions */}
              <div className="w-full grid grid-cols-2 gap-3 pt-4">
                <button className={`py-3.5 rounded-xl text-xs font-extrabold tracking-wider uppercase transition ${selectedTemplate.accentBg}`}>
                  Simpan Kontak
                </button>
                <button className="bg-white/5 hover:bg-white/10 border border-white/10 text-white py-3.5 rounded-xl text-xs font-bold transition">
                  Bagikan Profil
                </button>
              </div>
            </div>

            <div className="w-full max-w-md flex flex-col items-center space-y-2 z-10 mt-12 pt-6 border-t border-white/[0.05]">
              <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Powered by</span>
              <span className="text-[10px] font-black tracking-widest text-slate-400">TAP ID</span>
            </div>
          </div>
        )}

      </div>
    </>
  );
}