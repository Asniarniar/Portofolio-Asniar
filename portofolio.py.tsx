import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Instagram, 
  Mail, 
  Menu, 
  X, 
  ExternalLink, 
  BookOpen, 
  Layers, 
  User, 
  Send, 
  Sparkles,
  ArrowUpRight,
  ChevronRight,
  Terminal,
  Cpu,
  Globe,
  Database,
  Lock,
  HeartPulse
} from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [filterProject, setFilterProject] = useState('Semua');

  // Smooth scroll handler
  const scrollToSection = (id) => {
    setIsMenuOpen(false);
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['beranda', 'tentang', 'keahlian', 'proyek', 'kontak'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (contactForm.name && contactForm.email && contactForm.message) {
      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        setContactForm({ name: '', email: '', message: '' });
      }, 5000);
    }
  };

  const socialLinks = {
    instagram: "https://instagram.com/niarr.arn",
    linkedin: "https://linkedin.com/in/asniar", // Bisa disesuaikan nanti
    github: "https://github.com/Asniarniar",
    email: "mailto:asniarniar@gmail.com" // Menyesuaikan dengan username GitHub
  };

  const projects = [
    {
      title: "Sistem Prediktif Tingkat Stres Mahasiswa",
      category: "Machine Learning",
      tech: ["JavaScript", "HTML", "CSS", "Machine Learning Model"],
      description: "Aplikasi cerdas berbasis web untuk memprediksi tingkat stres mahasiswa menggunakan pendekatan algoritma Machine Learning.",
      image: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&q=80&w=600",
      demoLink: "https://github.com/Asniarniar/Sistem-Prediktif-Tingkat-Stres-Mahasiswa-Menggunakan-Metode-Machine-Learning",
      githubLink: "https://github.com/Asniarniar/Sistem-Prediktif-Tingkat-Stres-Mahasiswa-Menggunakan-Metode-Machine-Learning",
      icon: <HeartPulse className="text-pink-400" size={24} />
    },
    {
      title: "Tugas Kriptografi SHA-256 (Asniar)",
      category: "Keamanan Data",
      tech: ["HTML", "JavaScript", "SHA-256", "Cryptography"],
      description: "Implementasi algoritma hashing SHA-256 interaktif untuk melakukan enkripsi dan verifikasi keamanan data.",
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=600",
      demoLink: "https://github.com/Asniarniar/TUGAS-KRIPTOGRAFI-ASNIAR-10584110522-4-",
      githubLink: "https://github.com/Asniarniar/TUGAS-KRIPTOGRAFI-ASNIAR-10584110522-4-",
      icon: <Lock className="text-amber-400" size={24} />
    },
    {
      title: "Rumah Makan Masi-ppa (Kelompok 5)",
      category: "Web App",
      tech: ["HTML", "CSS", "JavaScript", "Responsive Design"],
      description: "Website profil interaktif Rumah Makan Masi-ppa yang dirancang bersama tim untuk menyajikan daftar menu dan info kuliner.",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600",
      demoLink: "https://github.com/Asniarniar/Rumah-Makan-Masi-ppa",
      githubLink: "https://github.com/Asniarniar/Rumah-Makan-Masi-ppa",
      icon: <Globe className="text-teal-400" size={24} />
    },
    {
      title: "Sistem Landing Page Rumah Makan",
      category: "Web App",
      tech: ["HTML", "CSS", "UI/UX Design"],
      description: "Platform web presentasi restoran untuk mempublikasikan menu, promosi, dan lokasi rumah makan secara dinamis.",
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=600",
      demoLink: "https://github.com/Asniarniar/rumahmakan",
      githubLink: "https://github.com/Asniarniar/rumahmakan",
      icon: <Database className="text-blue-400" size={24} />
    },
    {
      title: "Asniarniar.github.io Personal Space",
      category: "Web App",
      tech: ["HTML", "CSS", "GitHub Pages"],
      description: "Halaman web personal branding utama yang di-host langsung di GitHub Pages sebagai pusat portofolio statis.",
      image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=600",
      demoLink: "https://Asniarniar.github.io",
      githubLink: "https://github.com/Asniarniar/Asniarniar.github.io",
      icon: <Terminal className="text-emerald-400" size={24} />
    }
  ];

  const categories = ["Semua", "Web App", "Machine Learning", "Keamanan Data"];

  const filteredProjects = filterProject === "Semua" 
    ? projects 
    : projects.filter(p => p.category === filterProject);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-teal-500 selection:text-slate-950 overflow-x-hidden">
      
      {/* BACKGROUND DECORATIVE ELEMENTS */}
      <div className="absolute top-0 left-0 w-full h-screen pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-teal-500/10 blur-[120px]"></div>
        <div className="absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[120px]"></div>
        <div className="absolute top-[40%] left-[50%] -translate-x-1/2 w-[300px] h-[300px] rounded-full bg-indigo-500/5 blur-[100px]"></div>
      </div>

      {/* HEADER / NAVIGATION */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollToSection('beranda')}>
              <div className="bg-gradient-to-tr from-teal-400 to-emerald-500 p-2 rounded-lg text-slate-950 font-bold flex items-center justify-center">
                <Terminal size={20} />
              </div>
              <span className="font-bold text-lg sm:text-xl tracking-wider bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
                ASNIAR.dev
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {['Beranda', 'Tentang', 'Keahlian', 'Proyek', 'Kontak'].map((item) => {
                const sectionId = item.toLowerCase();
                const isActive = activeSection === sectionId;
                return (
                  <button
                    key={item}
                    onClick={() => scrollToSection(sectionId)}
                    className={`relative text-sm font-medium transition-colors duration-300 py-2 ${
                      isActive ? 'text-teal-400' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {item}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-teal-400 rounded-full animate-pulse"></span>
                    )}
                  </button>
                );
              })}
              <button 
                onClick={() => scrollToSection('kontak')}
                className="bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 border border-teal-500/30 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 hover:shadow-[0_0_15px_rgba(20,184,166,0.15)]"
              >
                Hubungi Saya
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-400 hover:text-white focus:outline-none p-2 rounded-lg hover:bg-slate-900"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-950 border-b border-slate-900 animate-fadeIn">
            <div className="px-4 pt-2 pb-6 space-y-3">
              {['Beranda', 'Tentang', 'Keahlian', 'Proyek', 'Kontak'].map((item) => {
                const sectionId = item.toLowerCase();
                const isActive = activeSection === sectionId;
                return (
                  <button
                    key={item}
                    onClick={() => scrollToSection(sectionId)}
                    className={`block w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-all ${
                      isActive 
                        ? 'bg-teal-500/10 text-teal-400 border-l-4 border-teal-400' 
                        : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
              <div className="pt-2 px-4">
                <button 
                  onClick={() => scrollToSection('kontak')}
                  className="w-full text-center bg-teal-500 text-slate-950 font-semibold py-3 rounded-lg hover:bg-teal-400 transition-all shadow-[0_4px_14px_rgba(20,184,166,0.3)]"
                >
                  Hubungi Saya
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section id="beranda" className="relative pt-32 pb-20 md:pt-48 md:pb-32 flex items-center min-h-[90vh]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="md:col-span-7 space-y-6 text-center md:text-left">
              <div className="inline-flex items-center space-x-2 bg-teal-500/10 border border-teal-500/30 text-teal-400 px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide uppercase">
                <Sparkles size={14} className="animate-pulse" />
                <span>Informatics Engineering Student</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none">
                Halo, Saya <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                  Asniar
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-400 max-w-xl mx-auto md:mx-0 font-light leading-relaxed">
                Membangun solusi digital inovatif melalui rekayasa perangkat lunak, sistem analisis data web, kriptografi, dan teknologi kecerdasan komputasional.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-4">
                <button
                  onClick={() => scrollToSection('proyek')}
                  className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950 font-bold rounded-xl hover:from-teal-400 hover:to-emerald-400 transition-all duration-300 shadow-[0_4px_20px_rgba(20,184,166,0.25)] hover:shadow-[0_4px_25px_rgba(20,184,166,0.4)] transform hover:-translate-y-0.5 flex items-center justify-center space-x-2"
                >
                  <span>Lihat Project Saya</span>
                  <ChevronRight size={18} />
                </button>
                <button
                  onClick={() => scrollToSection('kontak')}
                  className="w-full sm:w-auto px-8 py-3.5 bg-slate-900 hover:bg-slate-850 text-slate-200 border border-slate-800 hover:border-slate-700 font-semibold rounded-xl transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <span>Mari Berdiskusi</span>
                </button>
              </div>

              {/* Social Icons Link */}
              <div className="flex items-center justify-center md:justify-start space-x-5 pt-6 text-slate-400">
                <a href={socialLinks.github} target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-all duration-200 p-2 bg-slate-900 rounded-lg hover:bg-slate-850 border border-slate-850 flex items-center gap-2">
                  <Github size={20} />
                  <span className="text-xs font-semibold font-mono">Asniarniar</span>
                </a>
                <a href={socialLinks.instagram} target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-all duration-200 p-2 bg-slate-900 rounded-lg hover:bg-slate-850 border border-slate-850 flex items-center gap-2">
                  <Instagram size={20} />
                  <span className="text-xs font-semibold font-mono">niarr.arn</span>
                </a>
                <a href={socialLinks.email} className="hover:text-teal-400 transition-all duration-200 p-2 bg-slate-900 rounded-lg hover:bg-slate-850 border border-slate-850">
                  <Mail size={20} />
                </a>
              </div>
            </div>

            {/* Right Visual / Avatar Frame with Custom Styling */}
            <div className="md:col-span-5 flex justify-center">
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
                {/* Decorative glowing rings */}
                <div className="absolute inset-0 bg-gradient-to-tr from-teal-500 via-emerald-500 to-indigo-600 rounded-full blur-[25px] opacity-40 animate-pulse"></div>
                
                {/* Visual Frame */}
                <div className="absolute inset-2 rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden flex flex-col justify-center items-center p-6 text-center shadow-2xl">
                  
                  {/* Avatar Profile Illustration Representation */}
                  <div className="relative w-32 h-32 mb-4 rounded-full bg-slate-950 flex items-center justify-center border-2 border-teal-500/40 overflow-hidden shadow-inner">
                    <img 
                      src="https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=250" 
                      alt="Asniar Avatar" 
                      className="w-full h-full object-cover opacity-90 scale-105"
                    />
                  </div>
                  
                  <h3 className="font-bold text-xl text-white">Asniar</h3>
                  <p className="text-teal-400 text-xs font-mono mt-0.5">@Asniarniar</p>
                  
                  {/* Realtime GitHub Status Box */}
                  <div className="mt-4 bg-slate-950/90 p-3 rounded-xl border border-slate-800 text-left w-full font-mono text-xs text-slate-400">
                    <div className="flex items-center space-x-1.5 text-teal-400">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                      <p className="text-[10px] uppercase font-bold tracking-wider">Aktif di GitHub</p>
                    </div>
                    <p className="mt-1.5 pl-2 text-slate-300">github.com/<span className="text-teal-300 font-bold">Asniarniar</span></p>
                    <p className="pl-2 text-slate-400 text-[11px] mt-0.5">Informatics Student</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* TENTANG SAYA */}
      <section id="tentang" className="py-20 md:py-28 border-t border-slate-900 bg-slate-950/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              Tentang Saya
            </h2>
            <div className="h-1 w-16 bg-teal-500 mx-auto mt-4 rounded-full"></div>
            <p className="text-slate-400 mt-4">
              Latar belakang pendidikan dan motivasi saya di bidang rekayasa teknologi informasi.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Bio Card */}
            <div className="lg:col-span-5 bg-slate-900/60 border border-slate-850 rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center space-x-4">
                <div className="bg-teal-500/10 p-3 rounded-xl text-teal-400">
                  <BookOpen size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-white">Pendidikan Tinggi</h4>
                  <p className="text-sm text-slate-400 font-mono">Informatics Engineering</p>
                </div>
              </div>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Sebagai mahasiswa Teknik Informatika, saya mendedikasikan waktu untuk mempelajari dasar-dasar komputasi, pengembangan web secara komprehensif, keamanan informasi, serta implementasi kecerdasan buatan.
              </p>
              <div className="pt-2 border-t border-slate-800">
                <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-2">Fokus Akademik & Eksperimen</p>
                <div className="flex flex-wrap gap-2">
                  {["Machine Learning", "Kriptografi", "Web Desain", "Analisis Sistem", "UI/UX"].map((fokus) => (
                    <span key={fokus} className="bg-slate-950 text-slate-300 text-xs px-2.5 py-1 rounded-md border border-slate-800 font-medium">
                      {fokus}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Biography Text */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center space-x-2 text-teal-400">
                <User size={20} />
                <span className="font-semibold text-sm uppercase tracking-wider">Biografi & Tujuan</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Mengeksplorasi Teknologi untuk Menciptakan Efisiensi
              </h3>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                Ketertarikan saya dalam menulis kode dimulai dari tantangan logika yang seru. Melalui riset mandiri dan tugas-tugas kampus, saya menyadari pentingnya merancang perangkat lunak yang tidak hanya fungsional, namun juga aman dan ramah pengguna.
              </p>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                Beberapa proyek yang telah saya buat meliputi analisis prediktif tingkat stres menggunakan machine learning, rancangan web kolaborasi kuliner, dan juga simulasi kriptografi modern. Saya selalu siap untuk mengeksplorasi teknologi baru berikutnya.
              </p>

              {/* Quick stats/features */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="bg-slate-900/40 border border-slate-850 p-4 rounded-xl">
                  <span className="block text-2xl font-bold text-teal-400">5+</span>
                  <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">Repositori Publik</span>
                </div>
                <div className="bg-slate-900/40 border border-slate-850 p-4 rounded-xl">
                  <span className="block text-2xl font-bold text-teal-400">HTML & JS</span>
                  <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">Bahasa Utama</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* KEAHLIAN / SKILLS */}
      <section id="keahlian" className="py-20 md:py-28 border-t border-slate-900 bg-slate-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              Keahlian Teknis
            </h2>
            <div className="h-1 w-16 bg-teal-500 mx-auto mt-4 rounded-full"></div>
            <p className="text-slate-400 mt-4">
              Teknologi pemrograman dan analisis yang sering saya implementasikan dalam pengerjaan proyek.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Frontend Development */}
            <div className="bg-slate-900/40 border border-slate-850 hover:border-teal-500/20 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1">
              <div className="bg-teal-500/10 p-3.5 rounded-xl text-teal-400 w-fit mb-5">
                <Globe size={24} />
              </div>
              <h3 className="font-bold text-lg text-white mb-4">Frontend Web</h3>
              <p className="text-slate-400 text-sm mb-6">Membangun tampilan desain antarmuka web interaktif yang bersih dan responsif.</p>
              <div className="space-y-3">
                {[
                  { name: "HTML5 & CSS3", progress: "95%" },
                  { name: "JavaScript", progress: "80%" },
                  { name: "Tailwind CSS", progress: "75%" }
                ].map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-slate-300">{skill.name}</span>
                      <span className="text-teal-400">{skill.progress}</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-teal-500 h-full rounded-full" style={{ width: skill.progress }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Compute & Logic */}
            <div className="bg-slate-900/40 border border-slate-850 hover:border-teal-500/20 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1">
              <div className="bg-emerald-500/10 p-3.5 rounded-xl text-emerald-400 w-fit mb-5">
                <Cpu size={24} />
              </div>
              <h3 className="font-bold text-lg text-white mb-4">Pemrosesan & Algoritma</h3>
              <p className="text-slate-400 text-sm mb-6">Menyusun logika prediktif tingkat tinggi serta analisis enkripsi data.</p>
              <div className="space-y-3">
                {[
                  { name: "Machine Learning (JS/Python)", progress: "75%" },
                  { name: "Kriptografi (SHA-256)", progress: "85%" },
                  { name: "Struktur Algoritma", progress: "80%" }
                ].map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-slate-300">{skill.name}</span>
                      <span className="text-emerald-400">{skill.progress}</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full rounded-full" style={{ width: skill.progress }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools & Platform */}
            <div className="bg-slate-900/40 border border-slate-850 hover:border-teal-500/20 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1">
              <div className="bg-cyan-500/10 p-3.5 rounded-xl text-cyan-400 w-fit mb-5">
                <Layers size={24} />
              </div>
              <h3 className="font-bold text-lg text-white mb-4">Sistem & Kolaborasi</h3>
              <p className="text-slate-400 text-sm mb-6">Alat yang saya andalkan untuk mengelola kode sumber serta mempublikasikan situs web.</p>
              <div className="space-y-3">
                {[
                  { name: "Git & GitHub", progress: "90%" },
                  { name: "VS Code Editor", progress: "90%" },
                  { name: "GitHub Pages Hosting", progress: "85%" }
                ].map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-slate-300">{skill.name}</span>
                      <span className="text-cyan-400">{skill.progress}</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-cyan-500 h-full rounded-full" style={{ width: skill.progress }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* PORTFOLIO PROYEK */}
      <section id="proyek" className="py-20 md:py-28 border-t border-slate-900 bg-slate-950/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              Proyek Portofolio
            </h2>
            <div className="h-1 w-16 bg-teal-500 mx-auto mt-4 rounded-full"></div>
            <p className="text-slate-400 mt-4">
              Daftar repositori rill dari GitHub Anda <strong>@Asniarniar</strong> yang menunjukkan fokus studi dan rekayasa web Anda.
            </p>
          </div>

          {/* Project Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterProject(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  filterProject === cat
                    ? 'bg-teal-500 text-slate-950 font-bold shadow-lg shadow-teal-500/20'
                    : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-850 border border-slate-850'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div 
                key={index} 
                className="group bg-slate-900/40 border border-slate-850 hover:border-slate-800 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col h-full"
              >
                {/* Project Image */}
                <div className="relative h-44 overflow-hidden bg-slate-950">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-slate-950/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
                    <a 
                      href={project.githubLink} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="p-3 bg-slate-900 hover:bg-teal-500 hover:text-slate-950 text-white rounded-full transition-all"
                      title="Lihat Repositori"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                  <span className="absolute top-4 left-4 bg-slate-950/85 text-teal-400 text-xs font-semibold px-2.5 py-1 rounded-md border border-slate-800 flex items-center gap-1.5">
                    {project.icon}
                    <span>{project.category}</span>
                  </span>
                </div>

                {/* Project Info */}
                <div className="p-6 flex flex-col flex-grow space-y-3">
                  <h3 className="font-bold text-lg text-white group-hover:text-teal-400 transition-colors flex items-center justify-between">
                    <span className="line-clamp-2">{project.title}</span>
                    <ArrowUpRight size={18} className="text-slate-500 group-hover:text-teal-400 transition-colors flex-shrink-0" />
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed flex-grow line-clamp-3">
                    {project.description}
                  </p>
                  
                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-850">
                    {project.tech.map((t, idx) => (
                      <span key={idx} className="bg-slate-950 text-slate-400 text-[10px] px-2 py-0.5 rounded border border-slate-850 font-mono">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* HUBUNGI SAYA / CONTACT */}
      <section id="kontak" className="py-20 md:py-28 border-t border-slate-900 bg-slate-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Contact Info (Left) */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-slate-900/40 border border-slate-850 p-6 sm:p-8 rounded-2xl">
              <div>
                <h2 className="text-3xl font-bold text-white mb-3">Mari Bekerja Sama</h2>
                <p className="text-slate-400 text-sm leading-relaxed mb-8">
                  Punya ide proyek, penelitian bersama, atau ingin menanyakan tentang hasil pekerjaan saya? Silakan tinggalkan pesan melalui kanal yang tersedia.
                </p>

                <div className="space-y-6">
                  {/* Item Email */}
                  <div className="flex items-center space-x-4">
                    <div className="bg-teal-500/15 text-teal-400 p-3 rounded-xl border border-teal-500/20">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Kirim Email</p>
                      <a href={socialLinks.email} className="text-sm sm:text-base text-slate-200 hover:text-teal-400 transition-colors font-mono">
                        asniarniar@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* Item Instagram */}
                  <div className="flex items-center space-x-4">
                    <div className="bg-emerald-500/15 text-emerald-400 p-3 rounded-xl border border-emerald-500/20">
                      <Instagram size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Instagram</p>
                      <a href={socialLinks.instagram} target="_blank" rel="noreferrer" className="text-sm sm:text-base text-slate-200 hover:text-emerald-400 transition-colors font-mono">
                        @niarr.arn
                      </a>
                    </div>
                  </div>

                  {/* Item GitHub */}
                  <div className="flex items-center space-x-4">
                    <div className="bg-cyan-500/15 text-cyan-400 p-3 rounded-xl border border-cyan-500/20">
                      <Github size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">GitHub</p>
                      <a href={socialLinks.github} target="_blank" rel="noreferrer" className="text-sm sm:text-base text-slate-200 hover:text-cyan-400 transition-colors font-mono">
                        Asniarniar
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick links summary */}
              <div className="pt-6 border-t border-slate-850">
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-3">Pintasan Sosial</p>
                <div className="flex items-center space-x-4 font-mono">
                  <a href={socialLinks.github} target="_blank" rel="noreferrer" className="text-xs text-slate-400 hover:text-teal-400 flex items-center gap-1">
                    <Github size={12} /> GitHub
                  </a>
                  <span className="text-slate-800">|</span>
                  <a href={socialLinks.instagram} target="_blank" rel="noreferrer" className="text-xs text-slate-400 hover:text-teal-400 flex items-center gap-1">
                    <Instagram size={12} /> Instagram
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form (Right) */}
            <div className="lg:col-span-7 bg-slate-900/20 border border-slate-850 p-6 sm:p-8 rounded-2xl flex flex-col justify-center">
              <h3 className="text-xl font-bold text-white mb-6">Kirim Pesan Langsung</h3>
              
              {formSubmitted ? (
                <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-6 rounded-xl space-y-2 animate-fadeIn text-center">
                  <p className="font-bold text-lg">Terima kasih atas pesan Anda!</p>
                  <p className="text-sm text-slate-400 font-sans">Pesan telah terkirim secara simulasi. Saya akan segera menghubungi Anda melalui email yang diberikan.</p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Nama Lengkap</label>
                    <input 
                      type="text" 
                      id="name"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                      placeholder="Masukkan nama Anda"
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/20 transition-all text-sm"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Alamat Email</label>
                    <input 
                      type="email" 
                      id="email"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                      placeholder="nama@email.com"
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/20 transition-all text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Isi Pesan</label>
                    <textarea 
                      id="message"
                      rows="4"
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                      placeholder="Tulis pesan atau masukan Anda..."
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/20 transition-all text-sm resize-none"
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold py-3.5 rounded-xl transition-all duration-300 shadow-[0_4px_15px_rgba(20,184,166,0.2)] hover:shadow-[0_4px_20px_rgba(20,184,166,0.3)] flex items-center justify-center space-x-2 text-sm"
                  >
                    <span>Kirim Pesan</span>
                    <Send size={16} />
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-900 bg-slate-950/80 py-8 text-center text-slate-500 text-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex justify-center space-x-6 text-slate-400 font-mono">
            <a href={socialLinks.github} target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors">GitHub</a>
            <a href={socialLinks.instagram} target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors">Instagram</a>
            <a href={socialLinks.email} className="hover:text-teal-400 transition-colors">Email</a>
          </div>
          <p>© {new Date().getFullYear()} Asniar. All rights reserved.</p>
          <p className="text-slate-600">Dibuat dengan React & Tailwind CSS</p>
        </div>
      </footer>

    </div>
  );
}