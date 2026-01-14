import { useState, useEffect } from 'react';
import { Type, Languages, Moon, Sun, Menu, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import clsx from 'clsx';

export default function TopBar({ lang, setLang }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  // Detect scroll for styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changeFont = (size) => {
    document.documentElement.setAttribute("data-font", size);
  };

  return (
    <header
      className={clsx(
        "sticky top-0 z-50 transition-all duration-500",
        isScrolled ? "bg-white/80 backdrop-blur-xl border-b border-white/20 shadow-[0_8px_32px_0_rgba(15,23,42,0.08)]" : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 font-black text-2xl tracking-tighter text-slate-900 hover:opacity-80 transition-opacity">
          <div className="w-10 h-10 bg-slate-900 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-slate-900/20 rotate-3">
            J
          </div>
          <span className="premium-gradient-text">JurisAI</span>
        </Link>

        <div className="flex items-center gap-6">
          {/* Font Size Control */}
          <div className="hidden md:flex items-center bg-slate-900/5 rounded-2xl p-1 border border-slate-900/5">
            <button onClick={() => changeFont("small")} className="px-3 py-2 hover:bg-white hover:shadow-sm rounded-xl transition-all text-[10px] font-black uppercase text-slate-500 hover:text-slate-900">A-</button>
            <button onClick={() => changeFont("medium")} className="px-3 py-2 hover:bg-white hover:shadow-sm rounded-xl transition-all text-[12px] font-black uppercase text-slate-900">A</button>
            <button onClick={() => changeFont("large")} className="px-3 py-2 hover:bg-white hover:shadow-sm rounded-xl transition-all text-[14px] font-black uppercase text-slate-500 hover:text-slate-900">A+</button>
          </div>

          {/* Language Selector */}
          <div className="relative group">
            <div className="flex items-center gap-2 bg-white/50 backdrop-blur-sm border border-slate-200 rounded-2xl px-4 py-2 hover:bg-white hover:shadow-md transition-all cursor-pointer">
              <Languages size={18} className="text-slate-600" />
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="bg-transparent border-none outline-none text-xs font-bold text-slate-900 uppercase tracking-widest appearance-none cursor-pointer pr-4"
              >
                <option value="en">English</option>
                <option value="te">తెలుగు</option>
                <option value="hi">हिंदी</option>
                <option value="ta">தமிழ்</option>
              </select>
              <ChevronDown size={14} className="text-slate-500 absolute right-3 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
