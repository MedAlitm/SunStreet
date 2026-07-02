import { Heart } from 'lucide-react';
import { InstagramIcon, FacebookIcon, WhatsAppIcon } from './Icons';
import { useLang } from '../i18n/LanguageContext';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLang();

  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_1fr] gap-10">
          <div className="lg:col-span-1 min-w-0">
            <div className="flex items-center gap-2 mb-5 whitespace-nowrap">
              <img src="/images/logo.png" alt="SunStreet Logo" className="w-9 h-9 rounded-full object-cover flex-shrink-0" />
              <div className="min-w-0">
                <span className="font-cardot-hero text-[0.88rem] font-bold block leading-none text-white whitespace-nowrap tracking-[0.03em]"><span className="text-pink-soft">S</span>UN&nbsp;<span className="text-pink-soft">S</span>TREET</span>
                <span className="font-dancing text-sm text-gold-light">Café & Resto</span>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">{t('footer.description')}</p>
            <div className="flex gap-3">
              <a href="https://www.instagram.com/sunstreetcoffeeresto/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white/60 hover:bg-coral hover:text-white transition-all duration-300">
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a href="https://www.facebook.com/sunstreetsousse/photos?locale=fr_FR" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white/60 hover:bg-bright hover:text-white transition-all duration-300">
                <FacebookIcon className="w-4 h-4" />
              </a>
              <button onClick={() => { navigator.clipboard.writeText('26503502'); alert(t('whatsapp.copied')); }} className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white/60 hover:bg-emerald-500 hover:text-white transition-all duration-300 cursor-pointer">
                <WhatsAppIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-5 text-gold-light">{t('footer.quickLinks')}</h4>
            <ul className="space-y-3">
              {[
                { label: t('nav.home'), href: '#home' },
                { label: t('nav.about'), href: '#about' },
                { label: t('nav.menu'), href: '#menu' },
                { label: t('nav.gallery'), href: '#gallery' },
                { label: t('nav.reviews'), href: '#reviews' },
                { label: t('nav.contact'), href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-white/50 hover:text-gold-light transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-1 h-1 rounded-full bg-coral/50 group-hover:bg-coral transition-colors" />{link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-5 text-gold-light">{t('footer.ourMenu')}</h4>
            <ul className="space-y-3">
              {['Boissons', 'Breakfast', 'Lunch & Mains', 'Pizza', 'Crêpes & Gaufres', 'Steaks & Grills', 'Desserts', 'Suppléments'].map((item) => (
                <li key={item}>
                  <a href="#menu" className="text-white/50 hover:text-gold-light transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-1 h-1 rounded-full bg-coral/50 group-hover:bg-coral transition-colors" />{item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-5 text-gold-light">{t('footer.contactTitle')}</h4>
            <div className="space-y-4 text-sm">
              <div><p className="text-gold/60 text-xs uppercase tracking-wider mb-1">{t('footer.address')}</p><p className="text-white/60">Av. 14 Janvier<br />Hammam Sousse</p></div>
              <div><p className="text-gold/60 text-xs uppercase tracking-wider mb-1">{t('footer.phoneLabel')}</p><p className="text-white/60">26 503 502</p></div>
              <div><p className="text-gold/60 text-xs uppercase tracking-wider mb-1">{t('footer.emailLabel')}</p><p className="text-white/60">contact@sunstreetcafe.com</p></div>
              <div><p className="text-gold/60 text-xs uppercase tracking-wider mb-1">{t('footer.hoursLabel')}</p><p className="text-white/60">Mon–Fri: 08:00 – 00:00<br />Sat–Sun: 08:00 – 01:00</p></div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="font-semibold mb-1">{t('footer.newsletter')}</h4>
              <p className="text-white/45 text-sm">{t('footer.newsletterDesc')}</p>
            </div>
            <div className="flex w-full md:w-auto">
              <input type="email" placeholder={t('footer.enterEmail')} className="flex-grow md:w-64 px-4 py-3 bg-white/8 border border-white/15 rounded-l-full text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-gold/50 transition-colors" />
              <button className="px-6 py-3 bg-gradient-to-r from-gold to-gold-light text-navy font-bold rounded-r-full hover:shadow-lg hover:shadow-gold/20 transition-all text-sm whitespace-nowrap">{t('footer.subscribe')}</button>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/35">
            <p className="flex items-center gap-1">© {currentYear} SunStreet Café & Resto. {t('footer.madeWith')} <Heart className="w-3.5 h-3.5 text-coral fill-coral" /></p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-gold-light transition-colors">{t('footer.privacy')}</a>
              <a href="#" className="hover:text-gold-light transition-colors">{t('footer.terms')}</a>
              <a href="#" className="hover:text-gold-light transition-colors">{t('footer.sitemap')}</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
