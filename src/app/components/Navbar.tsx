import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, Moon, Sun, Globe } from 'lucide-react';

interface NavbarProps {
  isDark: boolean;
  setIsDark: (value: boolean) => void;
  language: 'en' | 'ar';
  setLanguage: (value: 'en' | 'ar') => void;
}

export function Navbar({ isDark, setIsDark, language, setLanguage }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const t = {
    en: {
      home: 'Home',
      services: 'Services',
      doctors: 'Doctors',
      features: 'Features',
      forDoctors: 'For Doctors',
      downloadApp: 'Download App',
      contact: 'Contact',
      login: 'Login',
      bookNow: 'Book Now'
    },
    ar: {
      home: 'الرئيسية',
      services: 'الخدمات',
      doctors: 'الأطباء',
      features: 'المميزات',
      forDoctors: 'للأطباء',
      downloadApp: 'حمل التطبيق',
      contact: 'اتصل بنا',
      login: 'تسجيل الدخول',
      bookNow: 'ابدأ الآن'
    }
  };

  const navItems = [
    { key: 'home', href: '#home' },
    { key: 'services', href: '#services' },
    { key: 'doctors', href: '#doctors' },
    { key: 'features', href: '#features' },
    { key: 'forDoctors', href: '#for-doctors' },
    { key: 'downloadApp', href: '#download' },
    { key: 'contact', href: '#contact' }
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/80 backdrop-blur-xl border-b border-border shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#008080] to-[#10B981] flex items-center justify-center">
              <span className="text-white text-xl">
                {language === 'ar' ? 'ك' : 'K'}
              </span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-[#008080] to-[#10B981] bg-clip-text text-transparent">
              {language === 'ar' ? 'كشفك' : 'Kashfak'}
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="text-sm hover:text-[#008080] transition-colors"
              >
                {t[language][item.key as keyof typeof t.en]}
              </a>
            ))}
          </div>

          {/* Right Side Controls */}
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
              className="w-9 h-9 rounded-lg bg-secondary/10 hover:bg-secondary/20 flex items-center justify-center transition-colors"
            >
              <Globe className="w-4 h-4" />
            </motion.button>

            {/* Dark Mode Toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsDark(!isDark)}
              className="w-9 h-9 rounded-lg bg-secondary/10 hover:bg-secondary/20 flex items-center justify-center transition-colors"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </motion.button>

            {/* Login Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden md:block px-4 py-2 rounded-lg border border-border hover:bg-secondary/10 transition-colors"
            >
              {t[language].login}
            </motion.button>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden md:block px-6 py-2 rounded-lg bg-gradient-to-r from-[#008080] to-[#10B981] text-white shadow-lg hover:shadow-xl transition-all"
            >
              {t[language].bookNow}
            </motion.button>

            {/* Mobile Menu Toggle */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-9 h-9 rounded-lg bg-secondary/10 flex items-center justify-center"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="lg:hidden bg-background/95 backdrop-blur-xl border-t border-border"
        >
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-4 py-3 rounded-lg hover:bg-secondary/10 transition-colors"
              >
                {t[language][item.key as keyof typeof t.en]}
              </a>
            ))}
            <button className="w-full px-4 py-3 rounded-lg border border-border hover:bg-secondary/10 transition-colors text-left">
              {t[language].login}
            </button>
            <button className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-[#008080] to-[#10B981] text-white">
              {t[language].bookNow}
            </button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
