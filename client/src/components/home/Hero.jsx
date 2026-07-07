import { Link } from 'react-router-dom';
import { FaArrowRight, FaLeaf } from 'react-icons/fa';
import { useI18n } from '../../i18n/I18nProvider';
import useContent from '../../hooks/useContent';

export default function Hero() {
  const { t, lang } = useI18n();
  const { data } = useContent('hero');
  const title = data?.title?.[lang] || t('home.heroTitle');
  const subtitle = data?.subtitle?.[lang] || t('home.heroSubtitle');

  return (
    <section className="relative bg-gradient-to-br from-olive-900 via-olive-800 to-sand-800 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 lg:space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
              <FaLeaf className="text-terracotta-400" />
              <span>From Agadir, Morocco</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-display font-bold leading-tight">
              {title}
            </h1>
            <p className="text-lg sm:text-xl text-sand-200 max-w-xl mx-auto lg:mx-0">
              {subtitle}
            </p>
            <div className={`flex flex-col sm:flex-row gap-4 justify-center lg:justify-start ${lang === 'ar' ? 'sm:flex-row-reverse' : ''}`}>
              <Link to="/shop" className="bg-terracotta-500 hover:bg-terracotta-600 text-white font-medium px-8 py-4 rounded-lg transition-all duration-300 inline-flex items-center justify-center gap-2 text-lg shadow-lg shadow-terracotta-500/25 hover:shadow-xl hover:shadow-terracotta-500/30">
                {t('home.heroCta')}
                <FaArrowRight className={lang === 'ar' ? 'rotate-180' : ''} />
              </Link>
              <Link to="/about" className="border-2 border-white/30 hover:border-white/60 text-white font-medium px-8 py-4 rounded-lg transition-all duration-300 inline-flex items-center justify-center gap-2 text-lg backdrop-blur-sm">
                {t('home.heroCta2')}
              </Link>
            </div>
          </div>

          <div className="hidden lg:block relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                  <div className="text-4xl mb-2">🌿</div>
                  <div className="font-display text-lg font-semibold">100% Organic</div>
                  <div className="text-sand-300 text-sm">Certified pure</div>
                </div>
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                  <div className="text-4xl mb-2">🏔️</div>
                  <div className="font-display text-lg font-semibold">From Agadir</div>
                  <div className="text-sand-300 text-sm">Souss Valley</div>
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                  <div className="text-4xl mb-2">👩🏽‍🌾</div>
                  <div className="font-display text-lg font-semibold">Women Made</div>
                  <div className="text-sand-300 text-sm">Berber cooperatives</div>
                </div>
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                  <div className="text-4xl mb-2">🌍</div>
                  <div className="font-display text-lg font-semibold">Worldwide</div>
                  <div className="text-sand-300 text-sm">Shipping globally</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-sand-50 to-transparent" />
    </section>
  );
}
