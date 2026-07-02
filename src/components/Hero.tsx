import { Clock, MapPin } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';

export default function Hero() {
  const { t } = useLang();

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img src="/images/hero-bg.jpg" alt="SunStreet Café Interior" className="w-full h-full object-cover" />
        <div className="hero-overlay absolute inset-0" />
      </div>

      <div className="absolute top-32 left-16 w-40 h-40 rounded-full lantern-glow animate-float opacity-60" />
      <div className="absolute bottom-32 right-16 w-48 h-48 rounded-full lantern-glow animate-float opacity-50" style={{ animationDelay: '1.5s' }} />

      <div className="absolute top-20 right-20 hidden lg:block opacity-20">
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
          <line x1="60" y1="0" x2="60" y2="30" stroke="#F26B5E" strokeWidth="2" />
          <line x1="60" y1="90" x2="60" y2="120" stroke="#F26B5E" strokeWidth="2" />
          <line x1="0" y1="60" x2="30" y2="60" stroke="#E91E63" strokeWidth="2" />
          <line x1="90" y1="60" x2="120" y2="60" stroke="#E91E63" strokeWidth="2" />
          <circle cx="60" cy="60" r="20" stroke="#F4B5B0" strokeWidth="1.5" fill="none" opacity="0.5" />
        </svg>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="animate-fade-in-up mt-8 md:mt-10" style={{ animationDelay: '0.2s' }}>
          <span className="inline-block font-dancing text-gold-light text-2xl md:text-3xl mb-4">{t('hero.welcome')}</span>
        </div>

        <h1 className="animate-fade-in-up font-cardot-hero inline-block whitespace-nowrap text-[2.15rem] sm:text-[3rem] md:text-[4.3rem] lg:text-[5.6rem] font-bold text-white mb-4 leading-tight" style={{ animationDelay: '0.4s' }}>
          <span className="text-pink-soft">S</span>UN <span className="text-pink-soft">S</span>TREET
        </h1>
        <h2 className="animate-fade-in-up font-playfair text-3xl md:text-5xl lg:text-6xl font-bold mb-6" style={{ animationDelay: '0.5s' }}>
          <span className="gold-shimmer">Café & Resto</span>
        </h2>

        <p className="animate-fade-in-up text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed font-light" style={{ animationDelay: '0.6s' }}>
          {t('hero.subtitle')}
        </p>

        <div className="animate-fade-in-up flex flex-wrap justify-center gap-4 mb-10" style={{ animationDelay: '0.8s' }}>
          <div className="flex items-center gap-2 bg-white/10 nav-blur px-4 py-2.5 rounded-full border border-white/10">
            <Clock className="w-4 h-4 text-gold-light" />
            <span className="text-white/90 text-sm">{t('hero.hours')}</span>
          </div>
          <div className="flex items-center gap-2 bg-white/10 nav-blur px-4 py-2.5 rounded-full border border-white/10">
            <MapPin className="w-4 h-4 text-coral" />
            <span className="text-white/90 text-sm">Av. 14 Janvier, Hammam Sousse</span>
          </div>
        </div>

        <div className="animate-fade-in-up flex flex-col sm:flex-row gap-4 justify-center" style={{ animationDelay: '1s' }}>
          <a href="#menu" className="px-8 py-4 bg-gradient-to-r from-gold to-gold-light text-navy font-bold rounded-full hover:shadow-xl hover:shadow-gold/30 transition-all duration-300 text-lg">
            {t('hero.exploreMenu')}
          </a>
          <a href="#contact" className="px-8 py-4 border-2 border-coral/60 text-white font-semibold rounded-full hover:bg-coral/15 hover:border-coral transition-all duration-300 text-lg">
            {t('hero.bookTable')}
          </a>
        </div>
      </div>


    </section>
  );
}
