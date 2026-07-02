import { useEffect, useRef, useState } from 'react';
import { Award, Users, Coffee, Heart } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useLang();

  const stats = [
    { icon: Coffee, value: '50+', label: t('about.coffeeVarieties'), color: 'text-gold' },
    { icon: Users, value: '10K+', label: t('about.happyCustomers'), color: 'text-coral' },
    { icon: Award, value: '5', label: t('about.yearsExcellence'), color: 'text-bright' },
    { icon: Heart, value: '100%', label: t('about.madeWithLove'), color: 'text-magenta' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setIsVisible(true); }, { threshold: 0.2 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-20 md:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="font-dancing text-coral text-2xl">{t('about.subtitle')}</span>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-navy mt-2 mb-4">{t('about.title')}</h2>
          <div className="section-divider" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl shadow-navy/15">
                <img src="/images/about-interior.jpg" alt="SunStreet Café Interior" className="w-full h-[400px] md:h-[500px] object-cover" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl border border-royal/10 max-w-[200px] hidden md:block">
                <div className="font-playfair text-4xl font-bold text-coral">5+</div>
                <div className="text-navy/60 text-sm mt-1">{t('about.yearsServing')}</div>
              </div>
              <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-gold/30 rounded-2xl -z-10" />
            </div>
          </div>

          <div className={`transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <h3 className="font-playfair text-2xl md:text-3xl font-bold text-navy mb-6">
              {t('about.heading')}<span className="text-coral">{t('about.headingAccent')}</span>
            </h3>
            <p className="text-navy/65 leading-relaxed mb-6">{t('about.p1')}</p>
            <p className="text-navy/65 leading-relaxed mb-8">{t('about.p2')}</p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { text: t('about.features.artisanCoffee'), dot: 'bg-gold' },
                { text: t('about.features.freshIngredients'), dot: 'bg-coral' },
                { text: t('about.features.cozyAtmosphere'), dot: 'bg-bright' },
                { text: t('about.features.friendlyStaff'), dot: 'bg-magenta' },
              ].map((f) => (
                <div key={f.text} className="flex items-center gap-2">
                  <div className={`w-2.5 h-2.5 rounded-full ${f.dot}`} />
                  <span className="text-navy/80 text-sm font-medium">{f.text}</span>
                </div>
              ))}
            </div>

            <a href="https://www.instagram.com/sunstreetcoffeeresto/" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-royal text-white font-semibold rounded-full hover:bg-bright transition-all duration-300 shadow-lg shadow-royal/20">
              {t('about.followJourney')}
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        </div>

        <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {stats.map((stat) => (
            <div key={stat.label} className="text-center bg-white rounded-2xl p-6 shadow-md hover:shadow-xl hover:shadow-royal/10 transition-all duration-300 border border-royal/5 group hover:-translate-y-1">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-blue-pale flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className="font-playfair text-3xl font-bold text-navy">{stat.value}</div>
              <div className="text-navy/50 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
