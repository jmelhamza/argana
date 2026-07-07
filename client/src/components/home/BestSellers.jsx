import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import { useI18n } from '../../i18n/I18nProvider';
import { fetchBestSellers } from '../../utils/api';
import ProductCard from '../shop/ProductCard';
import Spinner from '../common/Spinner';

export default function BestSellers() {
  const { t, lang } = useI18n();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBestSellers()
      .then((res) => setProducts(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-terracotta-500 font-semibold text-sm uppercase tracking-widest">Argana Heritage</span>
          <h2 className="section-title mt-2">{t('home.bestSellers')}</h2>
          <p className="section-subtitle">{t('home.bestSellersSub')}</p>
        </div>

        {loading ? (
          <Spinner />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Link to="/shop" className={`btn-secondary inline-flex items-center gap-2 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
            {t('home.heroCta')}
            <FaArrowRight className={lang === 'ar' ? 'rotate-180' : ''} />
          </Link>
        </div>
      </div>
    </section>
  );
}
