import { FaLeaf, FaVenus, FaTree, FaRecycle, FaStar } from 'react-icons/fa6';
import { useI18n } from '../../i18n/I18nProvider';
import useContent from '../../hooks/useContent';

const iconMap = {
  leaf: FaLeaf, tree: FaTree, venus: FaVenus, recycle: FaRecycle, star: FaStar,
  hand: FaLeaf
};

const fallbackBadges = [
  { title: '100% Organic', description: 'Certified organic', icon: 'leaf' },
  { title: 'Family Produced', description: 'From our grove in Agadir', icon: 'tree' },
  { title: 'Women Made', description: 'Supporting Berber cooperatives', icon: 'venus' },
  { title: 'Fully Traceable', description: 'Traceable to our farm', icon: 'recycle' },
  { title: 'Traditional Methods', description: 'Berber traditions', icon: 'star' }
];

export default function TrustBadges() {
  const { t, lang } = useI18n();
  const { data } = useContent('trust');
  const badges = data?.badges?.[lang] || fallbackBadges;

  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-terracotta-500 font-semibold text-sm uppercase tracking-widest">{t('home.trustTitle')}</span>
          <h2 className="section-title mt-2">{t('home.trustTitle')}</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8">
          {badges.map((badge, idx) => {
            const Icon = iconMap[badge.icon] || FaLeaf;
            return (
              <div key={idx} className="text-center group">
                <div className="w-16 h-16 mx-auto mb-4 bg-sand-100 group-hover:bg-terracotta-50 rounded-2xl flex items-center justify-center transition-colors duration-300">
                  <Icon className="text-2xl text-terracotta-500" />
                </div>
                <h3 className="font-display font-semibold text-olive-800 mb-2">{badge.title}</h3>
                <p className="text-sand-600 text-sm leading-relaxed">{badge.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 bg-olive-50 rounded-2xl p-8 text-center">
          <div className="flex flex-wrap items-center justify-center gap-8">
            <img src="https://placehold.co/120x40/EEE/999?text=Organic" alt="Organic Certified" className="h-8 opacity-60 grayscale" />
            <img src="https://placehold.co/120x40/EEE/999?text=UNESCO" alt="UNESCO Reserve" className="h-8 opacity-60 grayscale" />
            <img src="https://placehold.co/120x40/EEE/999?text=Fair+Trade" alt="Fair Trade" className="h-8 opacity-60 grayscale" />
            <img src="https://placehold.co/120x40/EEE/999?text=Morocco" alt="Made in Morocco" className="h-8 opacity-60 grayscale" />
          </div>
        </div>
      </div>
    </section>
  );
}
