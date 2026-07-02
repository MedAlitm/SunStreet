import { useEffect, useRef, useState } from 'react';
import { Sparkles, UtensilsCrossed } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';

const dailyDishImages = [
  '/images/menu-de-jour/dish-1.jpg',
  '/images/menu-de-jour/dish-2.jpg',
  '/images/menu-de-jour/dish-3.jpg',
  '/images/menu-de-jour/dish-4.jpg',
  '/images/menu-de-jour/dish-5.jpg',
];

export default function SpecialOffer() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useLang();

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setIsVisible(true); }, { threshold: 0.2 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFading(true);
      setTimeout(() => { setCurrentImage((prev) => (prev + 1) % dailyDishImages.length); setIsFading(false); }, 500);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={sectionRef} className="py-16 bg-navy relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      </div>
      <div className="absolute top-1/2 left-10 w-32 h-32 rounded-full lantern-glow animate-lantern opacity-30 -translate-y-1/2" />
      <div className="absolute top-1/4 right-16 w-24 h-24 rounded-full lantern-glow animate-lantern opacity-20" style={{ animationDelay: '1s' }} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`flex flex-col md:flex-row items-center gap-8 md:gap-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="md:w-1/3 flex-shrink-0">
            <div className="relative">
              <div className="w-64 h-64 md:w-72 md:h-72 rounded-full overflow-hidden shadow-2xl shadow-gold/20 mx-auto border-4 border-gold/20 relative">
                <img src={dailyDishImages[currentImage]} alt="Plat du Jour"
                  onError={(e) => { (e.target as HTMLImageElement).src = '/images/menu-de-jour/dish-1.jpg'; }}
                  className={`w-full h-full object-cover transition-opacity duration-500 ${isFading ? 'opacity-0' : 'opacity-100'}`} />
              </div>
              <div className="absolute -top-2 -right-2 bg-gradient-to-br from-coral to-magenta rounded-full flex items-center justify-center shadow-lg animate-bounce" style={{ width: '72px', height: '72px' }}>
                <span className="text-white font-bold text-[10px] text-center leading-tight uppercase">Plat<br/>du Jour</span>
              </div>
              <div className="absolute inset-0 rounded-full bg-gold/10 blur-2xl -z-10 scale-110" />
              <div className="flex justify-center gap-2 mt-4">
                {dailyDishImages.map((_, index) => (
                  <button key={index}
                    onClick={() => { setIsFading(true); setTimeout(() => { setCurrentImage(index); setIsFading(false); }, 300); }}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${currentImage === index ? 'bg-gold w-4' : 'bg-white/30 hover:bg-white/50'}`} />
                ))}
              </div>
            </div>
          </div>

          <div className="flex-grow text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-gold-light" />
              <span className="text-gold font-semibold text-sm uppercase tracking-wider">{t('special.dailySpecial')}</span>
            </div>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-white mb-4">
              {t('special.title')}<br /><span className="gold-shimmer">{t('special.time')}</span>
            </h2>
            <p className="text-white/60 mb-4 max-w-lg">
              {t('special.description')} <span className="text-gold-light font-semibold">{t('special.descriptionHighlight')}</span> {t('special.descriptionEnd')}
            </p>
            <div className="flex items-center gap-3 mb-6 justify-center md:justify-start">
              <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full border border-gold/20">
                <UtensilsCrossed className="w-4 h-4 text-gold-light" />
                <span className="text-white/80 text-sm">Couscous • Kafteji • Ojja • Brik & more</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <a href="#menu" className="px-6 py-3 bg-gradient-to-r from-gold to-gold-light text-navy font-bold rounded-full hover:shadow-lg hover:shadow-gold/30 transition-all duration-300">{t('special.viewMenu')}</a>
              <a href="#contact" className="px-6 py-3 border border-coral/50 text-coral font-semibold rounded-full hover:bg-coral/10 hover:border-coral transition-all duration-300">{t('special.reserveNow')}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
