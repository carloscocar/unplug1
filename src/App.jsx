import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  Target, 
  Play, 
  ArrowRight, 
  Globe,
  Instagram,
  Calendar,
  Layers,
  Users,
  Plus
} from 'lucide-react';

const App = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const TikTokIcon = ({ className }) => (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#00E600] selection:text-black" style={{ fontFamily: "'Europa Grotesk', sans-serif" }}>
      <style>{`
        @font-face {
          font-family: 'Europa Grotesk';
          src: url('europa-grotesk-sh-bold.otf') format('opentype');
          font-weight: bold;
          font-style: normal;
        }

        body {
          font-family: 'Europa Grotesk', sans-serif;
          background-color: #0a0a0a;
          -webkit-font-smoothing: antialiased;
        }

        .outline-text {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.08);
          color: transparent;
        }

        .tux-grid {
          display: grid;
          grid-template-columns: repeat(12, 1fr);
          gap: 1.5rem;
        }

        html {
          scroll-behavior: smooth;
        }

        .reveal-up {
          animation: revealUp 1s cubic-bezier(0.77, 0, 0.175, 1);
        }

        @keyframes revealUp {
          0% { transform: translateY(100%); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
      `}</style>

      {/* TUX-inspired Minimal Nav */}
      <nav className={`fixed w-full z-50 transition-all duration-700 ${scrolled ? 'bg-black/95 py-4 border-b border-white/5' : 'bg-transparent py-8'}`}>
        <div className="max-w-[1800px] mx-auto px-8 flex justify-between items-center">
          <div className="flex items-center">
            <img 
              src="logounplug.png" 
              alt="unplug growth agency" 
              className="h-12 md:h-16 w-auto object-contain" 
            />
          </div>
          
          <div className="hidden md:flex gap-12 text-[11px] font-bold lowercase tracking-[0.2em] text-white/50">
            <a href="#about" className="hover:text-[#00E600] transition-colors uppercase">01/ about</a>
            <a href="#work" className="hover:text-[#00E600] transition-colors uppercase">02/ work</a>
            <a href="#comparison" className="hover:text-[#00E600] transition-colors uppercase">03/ the math</a>
            <a href="#process" className="hover:text-[#00E600] transition-colors uppercase">04/ process</a>
          </div>

          <a href="#book" className="text-[11px] font-bold lowercase tracking-[0.2em] border-b border-[#00E600] pb-1 hover:text-[#00E600] transition-colors">
            book a call
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-[#0a0a0a] z-10"></div>
          <video autoPlay muted loop playsInline className="w-full h-full object-cover">
            <source src="your-background-video.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="relative z-20 text-center px-6">
          <div className="mb-2 text-center">
            <span className="inline-block text-[10px] font-bold lowercase tracking-[0.5em] text-[#00E600] reveal-up uppercase">
              // scaling streetwear since 2026
            </span>
          </div>
          <div className="text-center px-10 flex flex-col items-center">
            <h1 className="text-[12vw] md:text-[10vw] font-bold leading-[0.9] tracking-tight italic text-white reveal-up flex flex-col items-center">
              <span>you need to</span>
              <img 
                src="unplug cursive.png" 
                alt="unplug" 
                className="w-[70vw] md:w-[50vw] h-auto -mt-2 md:-mt-6 select-none pointer-events-none" 
              />
            </h1>
          </div>
          <div className="mt-8 max-w-xl mx-auto text-center">
            <p className="text-lg text-white/50 lowercase leading-relaxed reveal-up italic" style={{ animationDelay: '0.2s' }}>
              brutal meta & tiktok ads for clothing brands. <br />
              no roas, no pay. it's that simple.
            </p>
          </div>
          <div className="mt-12 flex justify-center gap-6 reveal-up" style={{ animationDelay: '0.4s' }}>
             <a href="#book" className="group flex items-center gap-3 text-sm font-bold lowercase tracking-widest border border-white/20 px-8 py-4 hover:bg-white hover:text-black transition-all duration-500">
               how to get people to actually buy your next drop <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-500" />
             </a>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4">
          <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-[#00E600] to-transparent"></div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/70 z-10"></div>
          <video autoPlay muted loop playsInline className="w-full h-full object-cover">
            <source src="your-about-video.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="relative z-20 text-center px-8 max-w-6xl">
          <span className="text-[10px] font-bold lowercase tracking-[0.4em] text-[#00E600] block mb-8 uppercase">01/ who are we?</span>
          <h2 className="text-5xl md:text-8xl font-bold lowercase italic tracking-tight leading-none mb-12 text-white">
            we master the <span className="text-[#00E600]">algorithm</span> so you can <br /> 
            master the <span className="bg-[#00E600] text-black px-4 py-2 mt-2 inline-block non-italic not-italic">culture.</span>
          </h2>
          <p className="text-xl md:text-2xl text-white/50 leading-relaxed lowercase max-w-2xl mx-auto italic">
            we aren't a corporate agency. we are streetwear addicts with a scaling obsession. we handle the numbers, you handle the heat.
          </p>
          <div className="mt-12 pt-4">
            <a href="#work" className="inline-flex items-center gap-3 text-sm font-bold lowercase tracking-widest border-b border-[#00E600] pb-2 hover:text-[#00E600] transition-all">
              see the results <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Work Section */}
      <section id="work" className="py-40 bg-[#070707] px-8 border-y border-white/5">
        <div className="max-w-[1800px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div>
              <span className="text-[10px] font-bold lowercase tracking-[0.4em] text-[#00E600] block mb-4 uppercase">02/ our work</span>
              <h2 className="text-7xl font-bold lowercase italic tracking-tight text-white">real results.</h2>
            </div>
            <p className="text-white/30 text-sm italic lowercase max-w-[200px]">six examples of brands we've scaled to new heights.</p>
          </div>

          <div className="tux-grid">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className={`col-span-12 md:col-span-6 lg:col-span-4 ${i % 2 === 0 ? 'lg:mt-24' : ''} mb-12`}>
                <div className="group relative aspect-[4/5] bg-zinc-900 overflow-hidden border border-white/5">
                  <div className="absolute inset-0 bg-black/60 group-hover:bg-black/20 transition-all duration-700 z-10"></div>
                  <div className="absolute top-8 left-8 z-20">
                    <span className="text-[10px] font-bold lowercase tracking-widest text-[#00E600] block mb-2 uppercase">case study 0{i}</span>
                    <h3 className="text-3xl font-bold lowercase italic tracking-tight">campaign asset</h3>
                  </div>
                  <div className="absolute bottom-8 right-8 z-20">
                    <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
                      <Plus className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Math Section */}
      <section id="comparison" className="py-40 bg-[#0a0a0a] px-8">
        <div className="max-w-[1800px] mx-auto">
          <div className="text-center mb-32">
            <span className="text-[10px] font-bold lowercase tracking-[0.4em] text-[#00E600] block mb-4 uppercase">03/ the economics</span>
            <h2 className="text-7xl md:text-9xl font-bold lowercase italic tracking-tight text-white">know the <span className="text-[#00E600]">math.</span></h2>
          </div>

          <div className="tux-grid mb-32">
            <div className="col-span-12 lg:col-span-6 p-12 bg-zinc-900/30 border border-white/5 hover:border-[#00E600]/30 transition-all duration-700 relative">
              <Instagram className="w-12 h-12 text-[#00E600] mb-8" />
              <h3 className="text-4xl font-bold lowercase italic mb-8 tracking-tight">meta ads</h3>
              <div className="space-y-6">
                <div className="flex justify-between border-b border-white/5 pb-4">
                  <span className="text-white/40 italic">target roas</span>
                  <span className="text-2xl font-bold tracking-tight">4.2x</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-4">
                  <span className="text-white/40 italic">strategy</span>
                  <span className="lowercase font-bold tracking-tight">brand stabilizer</span>
                </div>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-6 p-12 bg-zinc-900/30 border border-white/5 hover:border-[#00E600]/30 transition-all duration-700 relative">
              <TikTokIcon className="w-12 h-12 text-[#00E600] mb-8" />
              <h3 className="text-4xl font-bold lowercase italic mb-8 tracking-tight">tik tok</h3>
              <div className="space-y-6">
                <div className="flex justify-between border-b border-white/5 pb-4">
                  <span className="text-white/40 italic">target roas</span>
                  <span className="text-2xl font-bold tracking-tight">2.8x - 3.5x</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-4">
                  <span className="text-white/40 italic">strategy</span>
                  <span className="lowercase font-bold tracking-tight">growth engine</span>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="relative aspect-video bg-zinc-900 border border-white/5 rounded-sm overflow-hidden flex items-center justify-center group shadow-2xl">
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-700"></div>
              <div className="text-center z-20 group">
                <div className="w-20 h-20 rounded-full border border-white/20 flex items-center justify-center mb-4 mx-auto group-hover:bg-[#00E600] group-hover:border-[#00E600] transition-all duration-700">
                  <Play className="w-8 h-8 fill-white ml-1" />
                </div>
                <p className="text-[10px] font-bold lowercase tracking-[0.3em] text-[#00E600] uppercase">watch numbers breakdown</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-40 bg-white text-black px-8">
        <div className="max-w-[1800px] mx-auto">
          <div className="tux-grid">
            <div className="col-span-12 lg:col-span-4 mb-20 lg:mb-0">
               <span className="text-[10px] font-bold lowercase tracking-[0.4em] text-[#00E600] block mb-8 uppercase">04/ process</span>
               <h2 className="text-7xl font-bold lowercase italic tracking-tight leading-none">how we <br /> <span className="text-[#00E600]">unplug</span> <br /> them.</h2>
            </div>
            <div className="col-span-12 lg:col-span-8">
               {[
                 { id: "01", title: "audit & roadmap", body: "we dismantle your current strategy and rebuild it for high-scale streetwear growth." },
                 { id: "02", title: "creative deployment", body: "high-energy, high-retention video assets that speak to the culture." },
                 { id: "03", title: "aggressive scaling", body: "meta and tiktok testing at speed. we hunt for the winning combo." }
               ].map((item, idx) => (
                 <div key={idx} className="group border-b border-black/10 py-16 flex flex-col md:flex-row gap-8 items-baseline hover:bg-black/5 transition-all duration-500 px-4">
                   <span className="text-4xl font-bold italic tracking-tight text-black/10 group-hover:text-[#00E600] transition-colors">{item.id}</span>
                   <div className="flex-1">
                     <h4 className="text-4xl font-bold lowercase italic tracking-tight mb-4">{item.title}</h4>
                     <p className="text-black/50 text-xl max-w-xl lowercase leading-relaxed italic">{item.body}</p>
                   </div>
                   <ArrowRight className="w-8 h-8 opacity-0 group-hover:opacity-100 group-hover:translate-x-4 transition-all" />
                 </div>
               ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-40 bg-[#00E600] text-black text-center px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none text-[30vw] font-bold lowercase italic outline-text leading-none whitespace-nowrap select-none">
          performance only performance only
        </div>
        <div className="relative z-10 max-w-5xl mx-auto space-y-12">
          <h2 className="text-6xl md:text-[8vw] font-bold lowercase italic tracking-tight leading-none mb-12">
            "i'll scale your next drop for <span className="underline decoration-black/20 text-white">free.</span>"
          </h2>
          <p className="text-2xl md:text-4xl font-bold lowercase tracking-tight leading-tight max-w-4xl mx-auto italic">
            we know what we're doing, so we'll let you try it for free and if you see no roas, you don't pay.
          </p>
        </div>
      </section>

      {/* Final Booking Section */}
      <section id="book" className="py-40 bg-[#0a0a0a] px-8">
        <div className="max-w-[1800px] mx-auto text-center">
          <span className="text-[10px] font-bold lowercase tracking-[0.4em] text-[#00E600] block mb-12 uppercase">05/ get in touch</span>
          <h2 className="text-7xl md:text-[10vw] font-bold lowercase italic tracking-tight mb-20 leading-none text-white">
            book a <span className="text-[#00E600]">free</span> call.
          </h2>
          
          <div className="max-w-6xl mx-auto bg-zinc-900 border border-white/5 aspect-[16/9] flex items-center justify-center relative group">
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none flex items-center justify-center">
               <Calendar className="w-96 h-96 text-white" />
            </div>
            <div className="text-center p-12">
              <div className="w-20 h-20 rounded-full border border-[#00E600] flex items-center justify-center mx-auto mb-8 group-hover:bg-[#00E600] transition-all duration-700">
                <Calendar className="w-8 h-8 text-[#00E600] group-hover:text-black" />
              </div>
              <p className="text-xl font-bold lowercase tracking-widest text-white/20 italic">
                paste your calendly / booking iframe here
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-[#070707] px-8 border-t border-white/5">
        <div className="max-w-[1800px] mx-auto tux-grid opacity-50 text-[11px] font-bold uppercase tracking-widest text-white">
          <div className="col-span-12 lg:col-span-6 mb-12 lg:mb-0">
             <div className="flex items-center gap-2 mb-4">
               <Globe className="w-4 h-4 text-[#00E600]" />
               <span className="text-lg lowercase italic tracking-tight text-white">unplug</span>
             </div>
             <p className="max-w-xs leading-loose text-white/40 lowercase italic font-bold">we are a performance partner for the culture.</p>
          </div>
          <div className="col-span-6 lg:col-span-3">
            <h4 className="text-white mb-8 tracking-widest">// navigation</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="hover:text-[#00E600]">about</a></li>
              <li><a href="#work" className="hover:text-[#00E600]">work</a></li>
              <li><a href="#comparison" className="hover:text-[#00E600]">math</a></li>
            </ul>
          </div>
          <div className="col-span-6 lg:col-span-3">
            <h4 className="text-white mb-8 tracking-widest">// social</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-[#00E600]">instagram</a></li>
              <li><a href="#" className="hover:text-[#00E600]">tiktok</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-[1800px] mx-auto mt-20 pt-10 border-t border-white/5 text-center text-[9px] font-bold lowercase tracking-[0.5em] text-white/20">
          © 2026 unplug agency / performance only / stay low.
        </div>
      </footer>
    </div>
  );
};

export default App;