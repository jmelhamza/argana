import { Link } from 'react-router-dom';
import { FaLeaf, FaInstagram, FaFacebook, FaYoutube, FaEnvelope, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';
import { useI18n } from '../../i18n/I18nProvider';
import useContent from '../../hooks/useContent';

export default function Footer() {
  const { t, lang } = useI18n();
  const { data } = useContent('footer');

  const tagline = data?.tagline?.[lang] || 'Premium Argan products from our family farm in Agadir, Morocco. Authentic, organic, and traditionally crafted.';
  const address = data?.address?.[lang] || t('contact.address');
  const phone = data?.phone?.[lang] || t('contact.phone');
  const email = data?.email?.[lang] || t('contact.emailAddr');
  const social = data?.social?.[lang] || { instagram: '#', facebook: '#', youtube: '#' };

  return (
    <footer className="bg-olive-900 text-sand-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <FaLeaf size={24} className="text-terracotta-400" />
              <span className="font-display text-xl font-bold text-white">
                Argana <span className="text-terracotta-400">Heritage</span>
              </span>
            </div>
            <p className="text-sand-300 text-sm leading-relaxed">{tagline}</p>
            <div className="flex gap-3 pt-2">
              {social.instagram && <a href={social.instagram} className="bg-olive-700 hover:bg-terracotta-500 p-2.5 rounded-full transition-colors"><FaInstagram size={18} /></a>}
              {social.facebook && <a href={social.facebook} className="bg-olive-700 hover:bg-terracotta-500 p-2.5 rounded-full transition-colors"><FaFacebook size={18} /></a>}
              {social.youtube && <a href={social.youtube} className="bg-olive-700 hover:bg-terracotta-500 p-2.5 rounded-full transition-colors"><FaYoutube size={18} /></a>}
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-4">{t('footer.quickLinks')}</h3>
            <ul className="space-y-3">
              <li><Link to="/shop" className="text-sand-300 hover:text-terracotta-400 text-sm transition-colors">{t('nav.shop')}</Link></li>
              <li><Link to="/about" className="text-sand-300 hover:text-terracotta-400 text-sm transition-colors">{t('nav.about')}</Link></li>
              <li><Link to="/contact" className="text-sand-300 hover:text-terracotta-400 text-sm transition-colors">{t('nav.contact')}</Link></li>
              <li><a href="#" className="text-sand-300 hover:text-terracotta-400 text-sm transition-colors">{t('footer.privacy')}</a></li>
              <li><a href="#" className="text-sand-300 hover:text-terracotta-400 text-sm transition-colors">{t('footer.terms')}</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-4">{t('footer.contact')}</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-sand-300">
                <FaMapMarkerAlt className="mt-1 shrink-0 text-terracotta-400" />
                <span>{address}</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-sand-300">
                <FaPhone className="shrink-0 text-terracotta-400" />
                <span>{phone}</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-sand-300">
                <FaEnvelope className="shrink-0 text-terracotta-400" />
                <span>{email}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-4">{t('footer.newsletter')}</h3>
            <p className="text-sand-300 text-sm mb-4">{t('footer.newsletterText')}</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder={t('footer.emailPlaceholder')}
                className="flex-1 px-3 py-2.5 bg-olive-700 border border-olive-600 rounded-lg text-white placeholder-sand-400 text-sm focus:ring-2 focus:ring-terracotta-400 outline-none"
              />
              <button type="submit" className="bg-terracotta-500 hover:bg-terracotta-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors">
                {t('footer.subscribe')}
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="border-t border-olive-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sand-400 text-sm">
            &copy; {new Date().getFullYear()} Argana Heritage. {t('footer.rights')}
          </p>
          <div className="flex items-center gap-4 text-sand-400 text-xs">
            <span>Made with ❤️ in Agadir, Morocco</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
