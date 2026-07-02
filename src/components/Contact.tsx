import { useEffect, useRef, useState } from 'react';
import { MapPin, Phone, Clock, Mail, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { InstagramIcon, WhatsAppIcon, FacebookIcon } from './Icons';
import { useLang } from '../i18n/LanguageContext';

const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbyiTR1IeG17oQz8DXUDCu4Dk0PSH44o5bM5UtZ-lsgx0XuyYsCU1xslAg3iGB8qYjpaJw/exec';

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useLang();

  const [formData, setFormData] = useState({ name: '', phone: '', email: '', date: '', time: '', guests: '', requests: '' });

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setIsVisible(true); }, { threshold: 0.1 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    setErrorMsg('');
    try {
      const params = new URLSearchParams({ name: formData.name, phone: formData.phone, email: formData.email, date: formData.date, time: formData.time, guests: formData.guests, requests: formData.requests || 'None' });
      const url = GOOGLE_SHEET_URL + '?' + params.toString();
      try { await fetch(url, { method: 'GET', mode: 'no-cors' }); } catch { await new Promise<void>((resolve) => { const img = new Image(); img.onload = () => resolve(); img.onerror = () => resolve(); img.src = url; setTimeout(resolve, 3000); }); }
      setFormStatus('sent');
      setFormData({ name: '', phone: '', email: '', date: '', time: '', guests: '', requests: '' });
      setTimeout(() => setFormStatus('idle'), 5000);
    } catch { setFormStatus('error'); setErrorMsg(t('contact.errorTitle')); setTimeout(() => setFormStatus('idle'), 5000); }
  };

  const contactInfo = [
    { icon: MapPin, title: t('contact.visitUs'), lines: ['Av. 14 Janvier', 'Hammam Sousse'], iconColor: 'text-coral', bgColor: 'bg-coral/10' },
    { icon: Phone, title: t('contact.callUs'), lines: ['26 503 502'], iconColor: 'text-bright', bgColor: 'bg-bright/10' },
    { icon: Clock, title: t('contact.openingHours'), lines: ['Mon–Fri: 08:00 – 00:00', 'Sat–Sun: 08:00 – 01:00'], iconColor: 'text-gold', bgColor: 'bg-gold/10' },
    { icon: Mail, title: t('contact.emailUs'), lines: ['contact@sunstreetcafe.com'], iconColor: 'text-magenta', bgColor: 'bg-magenta/10' },
  ];

  const inputClasses = 'w-full px-4 py-3 rounded-xl border border-royal/15 bg-blue-pale/30 focus:border-royal focus:ring-2 focus:ring-royal/15 outline-none transition-all text-sm text-navy';

  return (
    <section id="contact" ref={sectionRef} className="py-20 md:py-28 bg-warm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-14 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="font-dancing text-coral text-2xl">{t('contact.subtitle')}</span>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-navy mt-2 mb-4">{t('contact.title')}</h2>
          <div className="section-divider" />
          <p className="text-navy/55 mt-6 max-w-2xl mx-auto">{t('contact.description')}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="grid sm:grid-cols-2 gap-5 mb-8">
              {contactInfo.map((info) => (
                <div key={info.title} className="bg-white rounded-2xl p-6 hover:shadow-lg hover:shadow-royal/8 transition-all duration-300 border border-royal/5 group hover:-translate-y-1">
                  <div className={`w-12 h-12 rounded-xl ${info.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <info.icon className={`w-5 h-5 ${info.iconColor}`} />
                  </div>
                  <h3 className="font-semibold text-navy mb-2">{info.title}</h3>
                  {info.lines.map((line, i) => (<p key={i} className="text-navy/55 text-sm">{line}</p>))}
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl p-6 border border-royal/5">
              <h3 className="font-semibold text-navy mb-4">{t('contact.followUs')}</h3>
              <div className="flex gap-3">
                <a href="https://www.instagram.com/sunstreetcoffeeresto/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-gradient-to-br from-coral via-magenta to-coral flex items-center justify-center text-white hover:shadow-lg hover:shadow-magenta/30 transition-all duration-300 hover:-translate-y-1">
                  <InstagramIcon className="w-5 h-5" />
                </a>
                <a href="https://www.facebook.com/sunstreetsousse/photos?locale=fr_FR" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-royal flex items-center justify-center text-white hover:shadow-lg hover:shadow-royal/30 transition-all duration-300 hover:-translate-y-1">
                  <FacebookIcon className="w-5 h-5" />
                </a>
                <button onClick={() => { navigator.clipboard.writeText('26503502'); alert(t('whatsapp.copied')); }} className="w-12 h-12 rounded-xl bg-emerald-500 flex items-center justify-center text-white hover:shadow-lg hover:shadow-emerald-500/30 transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                  <WhatsAppIcon className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="mt-6 rounded-2xl overflow-hidden shadow-lg h-[200px] bg-gradient-to-br from-royal/10 to-bright/10 flex items-center justify-center border border-royal/10">
              <div className="text-center">
                <div className="w-14 h-14 rounded-full bg-coral/10 flex items-center justify-center mx-auto mb-3"><MapPin className="w-7 h-7 text-coral" /></div>
                <p className="text-navy/55 text-sm">Av. 14 Janvier, Hammam Sousse</p>
                <a href="https://maps.app.goo.gl/ytbkQB1CsRA7uNHi6" target="_blank" rel="noopener noreferrer" className="text-royal text-sm font-semibold hover:text-bright transition-colors">{t('contact.getDirections')}</a>
              </div>
            </div>
          </div>

          <div className={`transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg shadow-royal/5 border border-royal/5">
              <h3 className="font-playfair text-2xl font-bold text-navy mb-2">{t('contact.makeReservation')}</h3>
              <p className="text-navy/55 text-sm mb-6">{t('contact.reservationDesc')}</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-navy/75 mb-1.5">{t('contact.fullName')} *</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="John Doe" className={inputClasses} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy/75 mb-1.5">{t('contact.phone')} *</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required placeholder="+216 XX XXX XXX" className={inputClasses} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy/75 mb-1.5">{t('contact.email')} *</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="john@example.com" className={inputClasses} />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-navy/75 mb-1.5">{t('contact.date')} *</label>
                    <input type="date" name="date" value={formData.date} onChange={handleChange} required className={inputClasses} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy/75 mb-1.5">{t('contact.time')} *</label>
                    <input type="time" name="time" value={formData.time} onChange={handleChange} required className={inputClasses} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy/75 mb-1.5">{t('contact.guests')} *</label>
                  <select name="guests" value={formData.guests} onChange={handleChange} required className={inputClasses}>
                    <option value="">{t('contact.selectGuests')}</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8, '9+'].map((n) => (<option key={n} value={n}>{n} {n === 1 ? t('contact.guest') : t('contact.guestsLabel')}</option>))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy/75 mb-1.5">{t('contact.specialRequests')}</label>
                  <textarea name="requests" value={formData.requests} onChange={handleChange} rows={3} placeholder={t('contact.specialRequestsPlaceholder')} className={`${inputClasses} resize-none`} />
                </div>

                {formStatus === 'sent' && (
                  <div className="flex items-center gap-3 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-700 animate-fade-in-up">
                    <CheckCircle className="w-5 h-5 flex-shrink-0" />
                    <div><p className="font-semibold text-sm">{t('contact.confirmed')}</p><p className="text-xs text-emerald-600 mt-0.5">{t('contact.confirmedDesc')}</p></div>
                  </div>
                )}
                {formStatus === 'error' && (
                  <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 animate-fade-in-up">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <div><p className="font-semibold text-sm">{t('contact.errorTitle')}</p><p className="text-xs text-red-600 mt-0.5">{errorMsg}</p></div>
                  </div>
                )}

                <button type="submit" disabled={formStatus === 'sending' || formStatus === 'sent'}
                  className={`w-full py-4 rounded-xl font-bold text-white transition-all duration-300 flex items-center justify-center gap-2 text-lg disabled:cursor-not-allowed ${formStatus === 'sent' ? 'bg-emerald-500 shadow-lg shadow-emerald-500/30' : formStatus === 'error' ? 'bg-red-500 shadow-lg shadow-red-500/30' : 'bg-gradient-to-r from-royal to-bright hover:shadow-xl hover:shadow-royal/30'}`}>
                  {formStatus === 'idle' && (<><Send className="w-5 h-5" />{t('contact.reserveMyTable')}</>)}
                  {formStatus === 'sending' && (<><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />{t('contact.sending')}</>)}
                  {formStatus === 'sent' && (<><CheckCircle className="w-5 h-5" />{t('contact.confirmed')}</>)}
                  {formStatus === 'error' && (<><AlertCircle className="w-5 h-5" />{t('contact.tryAgain')}</>)}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
