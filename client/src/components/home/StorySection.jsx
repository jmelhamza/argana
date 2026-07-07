import { Link } from 'react-router-dom';
import { FaArrowRight, FaQuoteLeft } from 'react-icons/fa';
import { useI18n } from '../../i18n/I18nProvider';

export default function StorySection() {
  const { t, lang } = useI18n();

  return (
    <section className="py-16 lg:py-24 bg-sand-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-[4/3] bg-gradient-to-br from-olive-200 to-terracotta-200 rounded-2xl overflow-hidden">
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-7xl mb-4">🌴</div>
                  <p className="font-display text-olive-800 text-xl italic">"From our family to yours"</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-terracotta-500/10 rounded-full blur-3xl" />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-olive-500/10 rounded-full blur-3xl" />
          </div>

          <div className="space-y-6">
            <span className="text-terracotta-500 font-semibold text-sm uppercase tracking-widest">{t('home.ourStory')}</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-olive-800 leading-tight">
              {t('home.ourStory')}
            </h2>
            <div className="relative">
              <FaQuoteLeft className="absolute -top-2 -left-2 text-terracotta-200 text-3xl" size={40} />
              <p className="text-sand-700 leading-relaxed pl-8">
                {t('home.storyP1')}
              </p>
            </div>
            <p className="text-sand-600 leading-relaxed">
              {t('home.storyP2')}
            </p>
            <Link to="/about" className={`btn-primary inline-flex items-center gap-2 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
              {t('home.heroCta2')}
              <FaArrowRight className={lang === 'ar' ? 'rotate-180' : ''} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
