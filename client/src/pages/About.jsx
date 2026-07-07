import { FaQuoteLeft, FaLeaf, FaHandshake, FaRecycle, FaStar } from 'react-icons/fa';
import { useI18n } from '../i18n/I18nProvider';
import useContent from '../hooks/useContent';

export default function About() {
  const { t, lang } = useI18n();
  const { data: aboutData } = useContent('about');
  const { data: teamData } = useContent('team');
  const p1 = aboutData?.paragraph1?.[lang] || t('about.p1');
  const p2 = aboutData?.paragraph2?.[lang] || t('about.p2');
  const p3 = aboutData?.paragraph3?.[lang] || t('about.p3');
  const p4 = aboutData?.paragraph4?.[lang] || t('about.p4');
  const members = teamData?.members?.[lang] || [
    { name: 'Fatima El Amrani', role: 'Founder & Matriarch', emoji: '👩🏽' },
    { name: 'Youssef El Amrani', role: 'Production Manager', emoji: '👨🏽' },
    { name: 'Aicha El Amrani', role: 'Quality Control & Export', emoji: '👩🏽' }
  ];

  const values = [
    { icon: FaLeaf, key: 'value1', descKey: 'value1Desc' },
    { icon: FaHandshake, key: 'value2', descKey: 'value2Desc' },
    { icon: FaRecycle, key: 'value3', descKey: 'value3Desc' },
    { icon: FaStar, key: 'value4', descKey: 'value4Desc' }
  ];

  return (
    <div>
      <section className="relative bg-gradient-to-br from-olive-900 via-olive-800 to-sand-800 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-terracotta-400 font-semibold text-sm uppercase tracking-widest">Argana Heritage</span>
          <h1 className="text-4xl lg:text-5xl font-display font-bold mt-4 mb-6">{t('about.title')}</h1>
          <p className="text-xl text-sand-200 max-w-2xl mx-auto">{t('about.subtitle')}</p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="aspect-square bg-gradient-to-br from-sand-100 to-olive-100 rounded-2xl flex items-center justify-center">
              <div className="text-center p-8">
                <div className="text-8xl mb-4">🌴</div>
                <p className="font-display text-olive-800 text-lg italic">Souss Valley, Agadir</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="relative">
                <FaQuoteLeft className="absolute -top-2 -left-2 text-terracotta-200 text-3xl" size={40} />
                <p className="text-sand-700 leading-relaxed pl-8">{p1}</p>
              </div>
              <p className="text-sand-600 leading-relaxed">{p2}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-4 md:order-2">
              <p className="text-sand-700 leading-relaxed">{p3}</p>
              <p className="text-sand-600 leading-relaxed">{p4}</p>
            </div>
            <div className="aspect-square bg-gradient-to-br from-terracotta-100 to-sand-100 rounded-2xl flex items-center justify-center md:order-1">
              <div className="text-center p-8">
                <div className="text-8xl mb-4">👩🏽‍🌾</div>
                <p className="font-display text-terracotta-700 text-lg italic">Berber Women Cooperatives</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-sand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">{t('about.mission')}</h2>
          </div>
          <p className="text-xl text-sand-700 max-w-3xl mx-auto text-center leading-relaxed">
            {t('about.missionText')}
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">{t('about.values')}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, key, descKey }) => (
              <div key={key} className="text-center card p-8">
                <div className="w-16 h-16 mx-auto mb-4 bg-terracotta-50 rounded-2xl flex items-center justify-center">
                  <Icon className="text-2xl text-terracotta-500" />
                </div>
                <h3 className="font-display font-semibold text-olive-800 mb-2">{t(`about.${key}`)}</h3>
                <p className="text-sand-600 text-sm">{t(`about.${descKey}`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-sand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="section-title mb-4">{t('about.meetFamily')}</h2>
          <p className="text-sand-600 max-w-2xl mx-auto mb-12">
            We are the El Amrani family from Agadir. For over ten generations, our family has cultivated Argan trees in the Souss Valley.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {members.map((member) => (
              <div key={member.name} className="card p-6">
                <div className="text-5xl mb-4">{member.emoji}</div>
                <h3 className="font-display font-semibold text-olive-800">{member.name}</h3>
                <p className="text-sand-500 text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
