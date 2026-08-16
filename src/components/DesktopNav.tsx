import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

type DesktopNavProps = {
  language: 'en' | 'dv';
  setLanguage: (language: 'en' | 'dv') => void;
};

export default function DesktopNav({ language, setLanguage }: DesktopNavProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 hidden lg:block bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex items-center justify-between gap-8 px-6 py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] rounded-2xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity" />
              <img src="/logo.jpg" alt="Ahdhan" className="relative h-14 w-14 object-contain rounded-2xl bg-white p-2 shadow-lg" />
            </div>
            <div className="hidden xl:block">
              <p className="text-sm font-bold text-[#8B5CF6] tracking-tight">Ahdhan</p>
              <p className="text-xs text-[#A78BFA] font-medium">އަށްދަން</p>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="flex-1">
            <ul className="flex items-center justify-center gap-1">
              {[
                { to: '/', label: 'މައި ޞަފްޙާ' },
                { to: '/categories', label: 'ބައިތައް' },
                { to: '/weather', label: 'މޫސުން' },
                { to: '/videos', label: 'ވީޑިއޯތައް' },
                { to: '/notifications', label: 'ނޮޓިފިކޭޝަންތައް' },
                { to: '/profile', label: 'ޕްރޮފައިލް' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="relative px-5 py-2.5 text-sm font-semibold text-[#8B5CF6] transition-all duration-300 hover:text-[#A78BFA] rounded-xl hover:bg-[#F3E8FF]/50"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Language Toggle */}
          <motion.button
            onClick={() => setLanguage(language === 'en' ? 'dv' : 'en')}
            className="relative inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#F3E8FF] to-[#E9D5FF] text-xl transition-all duration-300 hover:from-[#E9D5FF] hover:to-[#C4B5FD] hover:scale-110 shadow-md hover:shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Toggle language"
            title="Toggle language"
          >
            <span className="relative">{language === 'en' ? '🇬🇧' : '🇲🇻'}</span>
          </motion.button>
        </div>
      </div>
      
      {/* Bottom accent line */}
      <div className="h-0.5 bg-gradient-to-r from-transparent via-[#8B5CF6] to-transparent opacity-50" />
    </header>
  );
}
