import { useEffect, useRef, useState } from 'react';
import { StarIcon } from './Icons';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';

const reviews = [
  { name: 'Donia Miled', role: { en: 'Local Guide', fr: 'Local Guide' }, avatar: '👩', rating: 5,
    text: { en: 'Charming place for breakfast. Pleasant atmosphere and elegant decor, fast service and warm welcome. The dishes were delicious and generous, perfect to start the day in a relaxed atmosphere. ☕ 🥐 ✨', fr: 'Endroit charmant pour prendre le petit-déjeuner. Ambiance agréable et décor soigné, service rapide et accueil chaleureux. Les plats étaient délicieux et généreux, parfaits pour bien commencer la journée dans une atmosphère détendue. ☕ 🥐 ✨' }, date: { en: '10 months ago', fr: 'Il y a 10 mois' } },
  { name: 'Malick', role: { en: 'Local Guide', fr: 'Local Guide' }, avatar: '🧑', rating: 5,
    text: { en: 'Very good restaurant, the setting is pleasant, the servers are responsive and kind. I had a pasta dish that was super good. I was skeptical when I saw the plate soaked in sauce, but the pasta and sauce mix had the perfect balance.', fr: 'Très bon restaurant, le cadre est agréable, les serveurs sont réactifs et gentils. J\'ai pris un plat de pâtes qui était super bon. J\'étais sceptique quand j\'ai vu le plat imbibé de sauce, mais là le mélange pâtes et sauce il y avait le bon dosage.' }, date: { en: '5 months ago', fr: 'Il y a 5 mois' } },
  { name: 'An D', role: { en: 'Local Guide', fr: 'Local Guide' }, avatar: '👩‍🦰', rating: 5,
    text: { en: 'An absolutely fantastic place! 💙 Breakfast was delicious, prepared with love and perfect to start the day. Fresh ingredients, delicious combinations and beautifully presented. Service was excellent. The sea view completes everything. A true highlight I\'ll certainly be back! ⭐', fr: 'Un endroit absolument fantastique ! 💙 Le petit déjeuner était délicieux, préparé avec amour et parfait pour commencer la journée. Ingrédients frais, combinaisons délicieuses et magnifiquement présentées. Le service était excellent. La vue sur la mer complète tout. Un vrai moment fort je serai certainement de retour ! ⭐' }, date: { en: '8 months ago', fr: 'Il y a 8 mois' } },
  { name: 'So', role: { en: 'Google Review · Dinner', fr: 'Avis Google · Dîner' }, avatar: '👩', rating: 5,
    text: { en: 'I absolutely adore this restaurant. However, you have to love spicy food. For me it\'s the best. The decor, the attentive staff. You can go for a coffee or to eat. Magnificent decor... Thank you!', fr: 'J\'adooooooore ce restaurant. Par contre il faut aimer la nourriture très épicée. Pour moi c\'est le top. La déco, le personnel à l\'écoute. Vous pouvez y aller pour un café, pour manger. La déco magnifique... Merci.' }, date: { en: '8 months ago', fr: 'Il y a 8 mois' } },
  { name: 'Restaurant Guru', role: { en: 'Featured Review · 4.2 Google Rating', fr: 'Avis Sélectionné · Note Google 4.2' }, avatar: '⭐', rating: 5,
    text: { en: 'Dining at SUN STREET CAFE & RESTAURANT will be an unforgettable experience. The Mediterranean and Tunisian cuisine is quite good. Order delicious pasta. Try an amazing coffee here. Known for great service, a friendly team, cute decor and lovely atmosphere.', fr: 'Manger dans SUN STREET CAFE & RESTAURANT sera une expérience inoubliable. La cuisine méditerranéenne et tunisienne est plutôt bonne. Commandez des pâtes délicieuses. Essayez un café immense ici. Connu pour un bon service, une équipe aimable, un décor mignon et une atmosphère ravissante.' }, date: { en: 'Featured', fr: 'Sélectionné' } },
];

export default function Reviews() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const { lang, t } = useLang();

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setIsVisible(true); }, { threshold: 0.1 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const visibleCount = typeof window !== 'undefined' && window.innerWidth >= 1024 ? 3 : typeof window !== 'undefined' && window.innerWidth >= 768 ? 2 : 1;
  const maxIndex = Math.max(0, reviews.length - visibleCount);
  const next = () => setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  const prev = () => setCurrentIndex((prev) => Math.max(prev - 1, 0));

  const getText = (val: string | { en: string; fr: string }) => typeof val === 'string' ? val : val[lang];

  return (
    <section id="reviews" ref={sectionRef} className="py-20 md:py-28 bg-royal relative overflow-hidden">
      <div className="absolute top-0 left-0 w-72 h-72 bg-bright/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`text-center mb-14 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="font-dancing text-gold-light text-2xl">{t('reviews.subtitle')}</span>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mt-2 mb-4">{t('reviews.title')}</h2>
          <div className="section-divider" />
          <p className="text-white/50 mt-6 max-w-2xl mx-auto">{t('reviews.description')}</p>
        </div>

        <div className="relative">
          <div className="overflow-hidden">
            <div className="flex transition-transform duration-500 ease-out gap-6" style={{ transform: `translateX(-${currentIndex * (100 / visibleCount + 2)}%)` }}>
              {reviews.map((review, index) => (
                <div key={index} className={`flex-shrink-0 w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${index * 0.15}s` }}>
                  <div className="testimonial-card rounded-2xl p-6 md:p-8 h-full flex flex-col">
                    <Quote className="w-8 h-8 text-royal/20 mb-4" />
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <StarIcon key={i} className={`w-4 h-4 ${i < review.rating ? 'text-gold' : 'text-gray-300'}`} filled={i < review.rating} />
                      ))}
                    </div>
                    <p className="text-navy/65 leading-relaxed flex-grow mb-6 text-sm md:text-base">"{getText(review.text)}"</p>
                    <div className="flex items-center gap-3 pt-4 border-t border-royal/10">
                      <div className="w-12 h-12 rounded-full bg-blue-pale flex items-center justify-center text-2xl">{review.avatar}</div>
                      <div>
                        <div className="font-semibold text-navy">{review.name}</div>
                        <div className="text-navy/45 text-sm">{getText(review.role)}</div>
                      </div>
                      <div className="ml-auto text-xs text-navy/35">{getText(review.date)}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center gap-4 mt-8">
            <button onClick={prev} disabled={currentIndex === 0} className="w-12 h-12 rounded-full bg-white/10 hover:bg-gold/20 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center justify-center border border-white/10 hover:border-gold/40">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={next} disabled={currentIndex >= maxIndex} className="w-12 h-12 rounded-full bg-white/10 hover:bg-gold/20 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center justify-center border border-white/10 hover:border-gold/40">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className={`mt-14 text-center transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-3 bg-white/10 nav-blur px-6 py-3 rounded-full border border-white/10">
            <div className="flex gap-0.5">{[...Array(5)].map((_, i) => (<StarIcon key={i} className="w-5 h-5 text-gold" filled />))}</div>
            <span className="text-gold-light font-bold">4.9/5</span>
            <span className="text-white/50 text-sm">{t('reviews.basedOn')}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
