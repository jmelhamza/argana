import { useState } from 'react';
import { FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaPhone, FaPaperPlane } from 'react-icons/fa';
import { useI18n } from '../i18n/I18nProvider';
import useContent from '../hooks/useContent';
import toast from 'react-hot-toast';

export default function Contact() {
  const { t, lang } = useI18n();
  const { data } = useContent('contact');
  const address = data?.address?.[lang] || t('contact.address');
  const phone = data?.phone?.[lang] || t('contact.phone');
  const email = data?.email?.[lang] || t('contact.emailAddr');
  const whatsapp = data?.whatsapp?.[lang] || '2126XXXXXXXXX';
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    toast.success(t('contact.sent'));
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div>
      <section className="bg-gradient-to-br from-olive-900 via-olive-800 to-sand-800 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-display font-bold mb-4">{t('contact.title')}</h1>
          <p className="text-xl text-sand-200 max-w-2xl mx-auto">{t('contact.subtitle')}</p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              {sent ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
                  <div className="text-5xl mb-4">✅</div>
                  <p className="text-green-800 font-medium text-lg">{t('contact.sent')}</p>
                  <button onClick={() => setSent(false)} className="btn-secondary mt-4">Send another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-sand-700 mb-2">{t('contact.name')}</label>
                    <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-sand-700 mb-2">{t('contact.email')}</label>
                    <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-sand-700 mb-2">{t('contact.message')}</label>
                    <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="input-field" rows={5} required />
                  </div>
                  <button type="submit" className="btn-primary">
                    <FaPaperPlane size={16} />
                    {t('contact.send')}
                  </button>
                </form>
              )}
            </div>

            <div className="space-y-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-terracotta-50 rounded-xl flex items-center justify-center shrink-0">
                    <FaMapMarkerAlt className="text-terracotta-500 text-xl" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-olive-800">{t('contact.address')}</h3>
                    <p className="text-sand-600 text-sm">{address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-terracotta-50 rounded-xl flex items-center justify-center shrink-0">
                    <FaPhone className="text-terracotta-500 text-xl" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-olive-800">{t('contact.phone')}</h3>
                    <p className="text-sand-600 text-sm">{phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-terracotta-50 rounded-xl flex items-center justify-center shrink-0">
                    <FaEnvelope className="text-terracotta-500 text-xl" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-olive-800">{t('contact.emailAddr')}</h3>
                    <p className="text-sand-600 text-sm">{email}</p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-sand-200">
                <a
                  href={`https://wa.me/${whatsapp}?text=Hello%20Argana%20Heritage!`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-green-50 hover:bg-green-100 border border-green-200 rounded-xl p-4 transition-colors group"
                >
                  <FaWhatsapp className="text-green-600 text-3xl" />
                  <div>
                    <p className="font-semibold text-green-800 group-hover:text-green-900">{t('contact.whatsapp')}</p>
                    <p className="text-green-600 text-sm">Typically replies within 1 hour</p>
                  </div>
                </a>
              </div>

              <div className="pt-6 border-t border-sand-200">
                <h3 className="font-display font-semibold text-olive-800 mb-4">{t('contact.followUs')}</h3>
                <div className="flex gap-3">
                  {['Instagram', 'Facebook', 'YouTube', 'TikTok'].map((platform) => (
                    <a key={platform} href="#" className="w-12 h-12 bg-sand-100 hover:bg-terracotta-50 rounded-xl flex items-center justify-center text-sand-600 hover:text-terracotta-500 transition-colors">
                      <span className="text-xs font-bold">{platform[0]}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
