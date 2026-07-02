import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { InstagramIcon } from './Icons';
import { useLang } from '../i18n/LanguageContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang, t } = useLang();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.home'), href: '#home' },
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.menu'), href: '#menu' },
    { name: t('nav.gallery'), href: '#gallery' },
    { name: t('nav.reviews'), href: '#reviews' },
    { name: t('nav.contact'), href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-navy/95 nav-blur shadow-lg shadow-navy/30 py-2'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="animate-sun-pulse">
              <img src="/images/logo.png" alt="SunStreet Logo" className="w-11 h-11 rounded-full object-cover" />
            </div>
            <div className="flex flex-col">
              <span className="font-cardot-hero text-[1.05rem] font-bold text-white leading-tight tracking-wide">
                <span className="text-pink-soft">S</span>UN <span className="text-pink-soft">S</span>TREET
              </span>
              <span className="font-dancing text-sm text-gold-light tracking-wider">
                Café & Resto
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-white/80 hover:text-gold-light transition-colors duration-300 relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-coral to-gold transition-all duration-300 group-hover:w-full rounded-full" />
              </a>
            ))}
          </div>

          {/* Desktop CTA + Social + Lang */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Language Toggle */}
            <div className="flex items-center bg-white/10 rounded-full p-0.5 border border-white/15">
              <button
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 text-xs font-bold rounded-full transition-all duration-300 ${
                  lang === 'en' ? 'bg-gold text-navy' : 'text-white/60 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('fr')}
                className={`px-2.5 py-1 text-xs font-bold rounded-full transition-all duration-300 ${
                  lang === 'fr' ? 'bg-gold text-navy' : 'text-white/60 hover:text-white'
                }`}
              >
                FR
              </button>
            </div>

            <a
              href="https://www.instagram.com/sunstreetcoffeeresto/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-coral hover:border-coral transition-all duration-300"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="px-5 py-2.5 bg-gradient-to-r from-gold to-gold-light text-navy text-sm font-bold rounded-full hover:shadow-lg hover:shadow-gold/30 transition-all duration-300"
            >
              {t('nav.reserve')}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            {/* Mobile Lang Toggle */}
            <div className="flex items-center bg-white/10 rounded-full p-0.5 border border-white/15">
              <button
                onClick={() => setLang('en')}
                className={`px-2 py-1 text-xs font-bold rounded-full transition-all ${
                  lang === 'en' ? 'bg-gold text-navy' : 'text-white/60'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('fr')}
                className={`px-2 py-1 text-xs font-bold rounded-full transition-all ${
                  lang === 'fr' ? 'bg-gold text-navy' : 'text-white/60'
                }`}
              >
                FR
              </button>
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white p-2"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden transition-all duration-500 overflow-hidden ${
            isOpen ? 'max-h-[500px] opacity-100 mt-4' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="bg-navy/95 nav-blur rounded-2xl p-6 space-y-4 border border-bright/20">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-white/80 hover:text-gold-light transition-colors py-2 text-lg font-medium"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 border-t border-white/10 flex items-center gap-4">
              <a
                href="https://www.instagram.com/sunstreetcoffeeresto/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/70 hover:text-coral transition-colors"
              >
                <InstagramIcon className="w-5 h-5" />
                <span className="text-sm">{t('nav.followUs')}</span>
              </a>
            </div>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block text-center px-5 py-3 bg-gradient-to-r from-gold to-gold-light text-navy font-bold rounded-full hover:shadow-lg transition-all"
            >
              {t('nav.reserve')}
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
