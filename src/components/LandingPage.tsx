import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  Sparkles, 
  Calendar, 
  Mic, 
  CheckSquare, 
  Newspaper, 
  ArrowRight, 
  MessageSquare, 
  Star, 
  Heart,
  Smartphone,
  Info,
  ChevronRight,
  Send
} from "lucide-react";

interface LandingPageProps {
  onEnterWorkspace: (initialPrompt?: string) => void;
}

export default function LandingPage({ onEnterWorkspace }: LandingPageProps) {
  const [quickPrompt, setQuickPrompt] = useState("");

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickPrompt.trim()) {
      onEnterWorkspace(quickPrompt.trim());
    } else {
      onEnterWorkspace();
    }
  };

  const features = [
    {
      icon: <Calendar className="w-6 h-6 text-indigo-400" />,
      title: "Akıllı Planlayıcı ve Takvim",
      desc: "Sadie, toplantılarınızı, hatırlatıcılarınızı ve günlük planlarınızı otomatik olarak yönetir. İşlerinizi düzene sokarak zaman kazanmanızı sağlar.",
      bg: "from-indigo-950/40 to-slate-900/40"
    },
    {
      icon: <Mic className="w-6 h-6 text-teal-400" />,
      title: "Sesli Komut Entegrasyonu",
      desc: "Yapay zekanızla sesli olarak etkileşime girin. Ellerinizi kullanmadan hızlı yönlendirmeler yapın ve anında sesli yanıtlar alın.",
      bg: "from-teal-950/40 to-slate-900/40"
    },
    {
      icon: <CheckSquare className="w-6 h-6 text-fuchsia-400" />,
      title: "Zahmetsiz Görev Yönetimi",
      desc: "Günlük yapılacaklar listenizi kolayca organize edin, önceliklendirin ve tamamlayın. Sadie ile hiçbir detayı gözden kaçırmazsınız.",
      bg: "from-fuchsia-950/40 to-slate-900/40"
    },
    {
      icon: <Newspaper className="w-6 h-6 text-cyan-400" />,
      title: "Kişiselleştirilmiş Haber Sentezi",
      desc: "İlgi alanlarınıza ve hedeflerinize hitap eden en güncel gelişmeleri gerçek zamanlı arama motoru desteğiyle (Google Search Grounding) yakalayın.",
      bg: "from-cyan-950/40 to-slate-900/40"
    }
  ];

  const testimonials = [
    {
      quote: "Telefonumu sürekli kontrol etmek zorunda kalmadan günlük görevlerimi yönetmek o kadar kolaylaştı ki. Sadie muhteşem bir yardımcı.",
      author: "Sarah K.",
      role: "Girişimci"
    },
    {
      quote: "Yoğun çalışma tempom için adeta bir dönüm noktası oldu. Karmaşık istekleri analiz ederek tüm haftamı planlıyor.",
      author: "John S.",
      role: "Pazarlama Müdürü"
    },
    {
      quote: "İlgi alanlarımla ilgili en güncel haberleri ve gelişmeleri gerçek zamanlı olarak takip etmemi sağlıyor.",
      author: "Emily A.",
      role: "Yazılım Mühendisi"
    }
  ];

  return (
    <div id="landing-root" className="min-h-screen bg-slate-950 text-slate-100 font-sans relative overflow-hidden flex flex-col">
      {/* Background Decorative Ambient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-15%] right-[-10%] w-[60%] h-[60%] rounded-full bg-teal-950/20 blur-[150px] pointer-events-none" />
      <div className="absolute top-[40%] left-[35%] w-[30%] h-[30%] rounded-full bg-purple-900/10 blur-[120px] pointer-events-none" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Top Header / Nav */}
      <header id="landing-header" className="border-b border-slate-800/60 bg-slate-950/70 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-2"
          >
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-medium text-lg tracking-wider text-white">SADIE</span>
          </motion.div>

          <nav id="landing-nav" className="hidden md:flex items-center space-x-8 text-sm">
            <a href="#about" className="text-slate-400 hover:text-white transition-colors">Hakkında</a>
            <a href="#features" className="text-slate-400 hover:text-white transition-colors">Özellikler</a>
            <a href="#reviews" className="text-slate-400 hover:text-white transition-colors">Yorumlar</a>
            <span className="text-slate-600">|</span>
            <button 
              onClick={() => onEnterWorkspace()}
              className="text-indigo-400 hover:text-indigo-300 transition-colors py-1.5 px-3"
            >
              Daha Fazla Bilgi
            </button>
          </nav>

          <div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onEnterWorkspace()}
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4.5 py-2 rounded-lg shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/20 transition-all flex items-center space-x-1.5"
            >
              <span>Sadie'yi Dene</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </header>

      {/* Main Content Sections */}
      <main className="flex-grow">
        
        {/* HERO SECTION */}
        <section id="hero" className="max-w-7xl mx-auto px-6 pt-16 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative">
          <div className="lg:col-span-7 space-y-8 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center space-x-2 bg-indigo-950/50 border border-indigo-500/20 px-3 py-1 rounded-full text-indigo-300 text-xs font-semibold w-fit"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>iOS ve Android için Aktif</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="font-display font-medium text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1]"
            >
              Karşınızda <span className="text-indigo-400 relative">Sadie<span className="absolute bottom-2 left-0 w-full h-[3px] bg-indigo-500/30 rounded-full" /></span>, kişisel yapay zeka asistanınız
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-400 text-lg sm:text-xl leading-relaxed max-w-xl"
            >
              Yapay zeka asistanınızla tanışın ve hayatınızı kolaylaştırın. Sadie, toplantıları ayarlamak, görevleri takip etmek, canlı aramalar yapmak ve sesli komutları yanıtlamak için çalışma alanınızda sizi bekliyor.
            </motion.p>

            {/* Quick Interactive Input Box */}
            <motion.form
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              onSubmit={handleQuickSubmit}
              className="bg-slate-900/80 border border-slate-800/80 p-2 rounded-xl flex items-center shadow-2xl max-w-xl group hover:border-indigo-500/30 transition-all focus-within:ring-2 focus-within:ring-indigo-500/30"
            >
              <input
                type="text"
                placeholder="Merhaba Sadie! Bugün bana nasıl yardımcı olabilirsin?"
                value={quickPrompt}
                onChange={(e) => setQuickPrompt(e.target.value)}
                className="bg-transparent border-0 outline-hidden flex-grow text-sm px-4 text-slate-200 placeholder-slate-500 focus:ring-0 focus:outline-hidden"
              />
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-500 hover:scale-105 active:scale-95 text-white p-2.5 rounded-lg transition-all flex items-center justify-center h-10 w-10 shrink-0 shadow-lg shadow-indigo-500/10 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </motion.form>
          </div>

          {/* Glowing Sadie Neural Sphere (Interactive Orb Simulation!) */}
          <div className="lg:col-span-5 flex items-center justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative w-72 h-72 sm:w-[360px] sm:h-[360px] flex items-center justify-center cursor-pointer group"
              onClick={() => onEnterWorkspace()}
            >
              {/* Outer Ring */}
              <div className="absolute inset-0 rounded-full border border-indigo-500/20 animate-rotate-slow" />
              <div className="absolute inset-4 rounded-full border border-teal-500/10 animate-rotate-slow [animation-direction:reverse]" />
              
              {/* Spinning core */}
              <div className="absolute w-[80%] h-[80%] rounded-full bg-radial from-indigo-500/10 to-transparent blur-md" />

              {/* Sadie Central Mind Ball */}
              <motion.div 
                className="absolute w-44 h-44 rounded-full bg-gradient-to-tr from-indigo-600 to-teal-400 p-[1px] shadow-2xl shadow-indigo-500/30 flex items-center justify-center"
                animate={{
                  scale: [1, 1.03, 1],
                  filter: ["brightness(1)", "brightness(1.1)", "brightness(1)"]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <div className="w-full h-full rounded-full bg-slate-950 flex flex-col items-center justify-center text-center p-6 relative overflow-hidden">
                  {/* Subtle Grid inside orb */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:10px] pointer-events-none" />
                  
                  <Sparkles className="w-8 h-8 text-indigo-400 animate-pulse mb-2 text-glow" />
                  <span className="font-display font-medium text-xs tracking-widest text-slate-400 uppercase">Sadie Zihni</span>
                  <span className="text-white text-xs mt-1 font-mono">202.94.C8 // Aktif</span>

                  {/* Talking voice simulation waves */}
                  <div className="flex space-x-1.5 mt-4 items-end h-8">
                    {[0.6, 1.4, 0.9, 1.8, 1.0, 1.3, 0.7].map((speed, i) => (
                      <motion.div
                        key={i}
                        className="w-1 bg-indigo-400/80 rounded-full"
                        animate={{ height: ["10px", "28px", "10px"] }}
                        transition={{
                          duration: speed,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: i * 0.1
                        }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Tooltip Hover Helper */}
              <span className="absolute bottom-2 text-xs font-mono text-slate-500 group-hover:text-indigo-400 transition-colors">
                [ Çalışma Alanını Başlatmak İçin Tıklayın ]
              </span>
            </motion.div>
          </div>
        </section>

        {/* BRIGHT FEATURES SECTION (BENTO GRID STYLE) */}
        <section id="features" className="bg-slate-900/30 border-y border-slate-900 py-24 relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
              <h2 className="font-display font-medium text-3xl sm:text-4xl text-white">
                İşinizi Kolaylaştırmak İçin Geliştirilmiş Özellikler
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                Yapay zeka asistanı Sadie ile tamamen entegre, durum bilgisi olan interaktif çalışma hücreleri oluşturduk. Gerçek bir yapay zekanın gücünü keşfedin.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -4, borderColor: "rgba(99, 102, 241, 0.3)" }}
                  className={`bg-gradient-to-br ${f.bg} border border-slate-850 p-8 rounded-2xl relative overflow-hidden group transition-all`}
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/2 rounded-full blur-2xl group-hover:bg-indigo-500/5 transition-all" />
                  <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-6 shadow-inner">
                    {f.icon}
                  </div>
                  <h3 className="font-display font-medium text-xl text-white mb-2">{f.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
                  
                  <div className="mt-6">
                    <button 
                      onClick={() => onEnterWorkspace()}
                      className="text-xs font-semibold text-indigo-400 group-hover:text-indigo-300 transition-all inline-flex items-center space-x-1 cursor-pointer"
                    >
                      <span>Modülü dene</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT WORKSPACE PREVIEW MODULE */}
        <section id="about" className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="h-2 w-12 bg-indigo-500 rounded-full" />
            <span className="font-display font-medium text-sm text-indigo-400 tracking-wider block uppercase">Yeni Nesil Çalışma Alanı</span>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl text-white leading-tight">
              Görevleri, takvimi ve canlı internet bilgisini birleştiren akıllı bir dost.
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Sadie ile konuştuğunuzda, sadece sohbet etmez. Yapısal işleri de algılar:
            </p>
            <ul className="space-y-3.5 text-sm text-slate-300">
              <li className="flex items-start space-x-2.5">
                <div className="h-5 w-5 bg-indigo-950 border border-indigo-500/30 text-indigo-400 flex items-center justify-center rounded-sm mt-0.5 pointer-events-none text-xs">✔</div>
                <span><strong>Yapılandırılmış Yapay Zeka Eylemleri:</strong> Sadie mesajınızdaki niyeti anlar; "yarın toplantı ekle" dediğinizde otomatik olarak takviminize işler.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <div className="h-5 w-5 bg-indigo-950 border border-indigo-500/30 text-indigo-400 flex items-center justify-center rounded-sm mt-0.5 pointer-events-none text-xs">✔</div>
                <span><strong>Doğrulanmış Canlı Bilgi:</strong> Sadie, Google Arama desteği sayesinde sorularınızı güncel internet bilgileriyle sentezler ve referanslar ekler.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <div className="h-5 w-5 bg-indigo-950 border border-indigo-500/30 text-indigo-400 flex items-center justify-center rounded-sm mt-0.5 pointer-events-none text-xs">✔</div>
                <span><strong>Sesli Sentez Altyapısı:</strong> Sadie'nin size sesli yanıt vermesini sağlamak için mikrofon ve ses düğmesini dilediğiniz an açıp kapatabilirsiniz.</span>
              </li>
            </ul>

            <div className="pt-4">
              <button 
                onClick={() => onEnterWorkspace()}
                className="bg-indigo-600/10 hover:bg-slate-900 border border-indigo-500/25 hover:border-indigo-400/50 text-indigo-300 font-medium px-6 py-3 rounded-xl transition-all inline-flex items-center space-x-2 text-sm cursor-pointer"
              >
                <span>Çalışma Alanı Panelini Başlat</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-slate-950 border border-slate-850 p-6 rounded-2xl relative shadow-2xl overflow-hidden group">
            <div className="absolute top-2 right-2 flex space-x-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
            </div>

            {/* Custom Interactive Preview Frame */}
            <div className="space-y-4 pt-4 border-t border-slate-900/80 mt-2 font-mono text-xs">
              <div className="text-slate-500">// Sadie Ajan Hattı Simülasyonu</div>
              <div className="flex items-start space-x-2 bg-slate-900/60 p-2.5 border border-slate-800/40 rounded-lg">
                <div className="text-indigo-400 shrink-0 select-none">Kullanıcı:</div>
                <div className="text-slate-300 font-sans">Sadie, yarın sabah için kodlama seansı planla ve yeni TS kütüphanelerini araştır.</div>
              </div>

              <div className="flex items-start space-x-2 bg-slate-900/40 p-2.5 border border-indigo-950/30 rounded-lg relative overflow-hidden">
                <div className="absolute -inset-1.5 bg-indigo-500/1 filter blur-lg" />
                <div className="text-teal-400 shrink-0 select-none">Sadie:</div>
                <div className="text-slate-300 font-sans space-y-2">
                  <p>Tabii ki! Yarın için akıllı takviminize sabah saatine 'Kodlama Seansı' ekledim.</p>
                  <p>Yeni TypeScript kütüphaneleri ve ekosistem güncellemeleri üzerine canlı aramayı da başlatıyorum.</p>
                  <div className="bg-slate-950 border border-slate-900 p-2 rounded-md border-l-2 border-l-indigo-500 flex flex-col space-y-1">
                    <span className="text-[10px] text-indigo-400">⚡ Tetiklenen 2 Sistem Eylemi:</span>
                    <span className="text-[10px] text-teal-300 font-mono">- [ADD_EVENT] Başlık: Kodlama Seansı</span>
                    <span className="text-[10px] text-teal-300 font-mono">- [SEARCH_NEWS] Arama: Yeni TypeScript Kütüphaneleri 2026</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* REVIEWS SECTION */}
        <section id="reviews" className="bg-slate-900/20 border-t border-slate-900 py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
              <h2 className="font-display font-medium text-3xl text-white">
                Kullanıcılarımız Sadie hakkında ne düşünüyor?
              </h2>
              <div className="flex justify-center text-yellow-500 space-x-1">
                <Star className="w-5 h-5 fill-yellow-500" />
                <Star className="w-5 h-5 fill-yellow-500" />
                <Star className="w-5 h-5 fill-yellow-500" />
                <Star className="w-5 h-5 fill-yellow-500" />
                <Star className="w-5 h-5 fill-yellow-500" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t, idx) => (
                <div 
                  key={idx}
                  className="bg-slate-900/40 border border-slate-800/80 p-6 rounded-xl flex flex-col justify-between"
                >
                  <p className="text-slate-300 text-sm leading-relaxed italic mb-6">
                    “{t.quote}”
                  </p>
                  <div className="flex items-center space-x-3.5 pt-4 border-t border-slate-900">
                    <div className="w-10 h-10 rounded-full bg-indigo-950 border border-indigo-800 flex items-center justify-center font-bold text-indigo-300 text-xs">
                      {t.author.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-sans font-semibold text-sm text-white">{t.author}</h4>
                      <p className="text-slate-500 text-xs">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DOWNLOAD COMPLIANT BLOCK */}
        <section id="download" className="max-w-7xl mx-auto px-6 py-20">
          <div className="bg-gradient-to-tr from-indigo-950 via-slate-950 to-indigo-950/40 border border-indigo-500/20 p-12 rounded-3xl text-center space-y-8 relative overflow-hidden">
            <div className="absolute -top-32 -left-32 w-64 h-64 bg-indigo-500/5 rounded-full blur-[100px]" />
            <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-teal-500/5 rounded-full blur-[100px]" />

            <div className="w-16 h-16 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-xl shadow-lg">
              😄
            </div>

            <div className="space-y-3">
              <h2 className="font-display font-medium text-3xl text-white">Sadie'yi İndirin</h2>
              <p className="text-slate-400 max-w-lg mx-auto text-sm sm:text-base leading-relaxed">
                Tüm platformlarda mevcuttur. Kişisel yapay zeka asistanınız her an yanınızda. Hemen şimdi tarayıcınızda doğrudan çalıştırmak için de giriş yapabilirsiniz.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
              <button 
                onClick={() => onEnterWorkspace()}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-7 py-3 rounded-xl transition-all shrink-0 w-full sm:w-auto shadow-lg shadow-indigo-500/10 cursor-pointer"
              >
                Sadie Web Çalışma Alanını Başlat (Anında Giriş)
              </button>
              <button 
                onClick={() => alert("Simülatör: Sadie uygulaması yerel paket indirme isteği alındı. Gerçek zamanlı tam donanımlı çalışma alanını denemek için lütfen 'Web Çalışma Alanını Başlat' düğmesini kullanın!")}
                className="bg-slate-900 hover:bg-slate-850 text-slate-300 border border-slate-800 font-medium px-7 py-3 rounded-xl transition-all shrink-0 w-full sm:w-auto cursor-pointer"
              >
                Uygulama Paketlerini İndir
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer id="landing-footer" className="border-t border-slate-900 bg-slate-950/90 py-12 text-sm text-slate-400 font-sans mt-auto">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 rounded-md bg-indigo-600 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-medium text-white tracking-widest text-sm">SADIE</span>
            </div>
            <p className="text-slate-500 leading-relaxed text-xs">
              © 2035 Sadie. Tüm hakları saklıdır. Wix Studio tasarımı temel alınarak tam donanımlı, gerçek zamanlı AI entegrasyonu ile yeniden modellenmiştir.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h5 className="font-display font-semibold text-slate-200">İletişime Geçin</h5>
            <p className="text-slate-400 text-xs">500 Terry Francine Street, SF, CA 94158</p>
            <p className="text-slate-400 text-xs">
              E-posta: <a href="mailto:info@mysite.com" className="text-indigo-400 hover:underline">info@mysite.com</a>
            </p>
            <p className="text-slate-400 text-xs">Tel: 123-456-7890</p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h5 className="font-display font-semibold text-slate-200">Yasal</h5>
            <div className="flex flex-col space-y-1.5 text-xs">
              <span className="hover:text-slate-300 cursor-pointer">Kullanım Koşulları</span>
              <span className="hover:text-slate-300 cursor-pointer">Gizlilik Politikası</span>
              <span className="hover:text-slate-300 cursor-pointer">Erişilebilirlik Beyanı</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
