import { useEffect, useRef, useState } from 'react';
import { InstagramIcon } from './Icons';
import { useLang } from '../i18n/LanguageContext';

export default function Gallery() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useLang();

  const galleryImages = [
    { src: '/images/hero-bg.jpg', alt: t('galleryAlts.interior'), span: 'md:col-span-2 md:row-span-2' },
    { src: '/images/food-1.jpg', alt: t('galleryAlts.coffee'), span: '' },
    { src: '/images/food-2.jpg', alt: t('galleryAlts.pasta'), span: '' },
    { src: '/images/food-3.jpg', alt: t('galleryAlts.steak'), span: 'md:col-span-2' },
    { src: '/images/dessert.jpg', alt: t('galleryAlts.dessert'), span: '' },
    { src: '/images/food-4.jpg', alt: t('galleryAlts.salad'), span: '' },
    { src: '/images/drinks.jpg', alt: t('galleryAlts.drinks'), span: '' },
    { src: '/images/about-interior.jpg', alt: t('galleryAlts.ambiance'), span: '' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setIsVisible(true); }, { threshold: 0.1 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="gallery" ref={sectionRef} className="py-20 md:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-14 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="font-dancing text-coral text-2xl">{t('gallery.subtitle')}</span>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-navy mt-2 mb-4">{t('gallery.title')}</h2>
          <div className="section-divider" />
          <p className="text-navy/55 mt-6 max-w-2xl mx-auto">{t('gallery.description')}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {galleryImages.map((image, index) => (
            <div key={index} className={`gallery-item group relative ${image.span} cursor-pointer`}
              style={{ transitionDelay: `${index * 0.1}s`, opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.8s ease-out' }}>
              <img src={image.src} alt={image.alt}
                className={`w-full object-cover rounded-xl ${image.span.includes('row-span-2') ? 'h-full min-h-[300px] md:min-h-[420px]' : 'h-48 md:h-52'}`} />
              <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/60 transition-all duration-500 rounded-xl flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-90 group-hover:scale-100 text-center">
                  <div className="w-14 h-14 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center mx-auto mb-3">
                    <InstagramIcon className="w-6 h-6 text-gold-light" />
                  </div>
                  <p className="text-white text-sm font-medium">{image.alt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center mt-12 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <a href="https://www.instagram.com/sunstreetcoffeeresto/" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-coral via-magenta to-coral text-white font-semibold rounded-full hover:shadow-xl hover:shadow-magenta/30 transition-all duration-300 text-lg">
            <InstagramIcon className="w-6 h-6" />
            {t('gallery.follow')}
          </a>
        </div>
      </div>
    </section>
  );
}
