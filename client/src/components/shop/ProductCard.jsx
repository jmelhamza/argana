import { Link } from 'react-router-dom';
import { FaShoppingCart, FaLeaf, FaStar } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import { useI18n } from '../../i18n/I18nProvider';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const { t, lang } = useI18n();

  const formatPrice = (price) => {
    return `${price.toFixed(2)} ${t('common.mad')}`;
  };

  return (
    <div className="card group">
      <Link to={`/product/${product.slug}`} className="block relative aspect-square bg-gradient-to-br from-sand-100 to-olive-50 overflow-hidden">
        {product.images?.[0] ? (
          <img
            src={product.images[0]}
            alt={product.name[lang]}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <FaLeaf className="text-sand-300 text-6xl" />
          </div>
        )}
        {product.isBestSeller && (
          <div className="absolute top-3 left-3 bg-gold-400 text-olive-900 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
            <FaStar size={10} />
            Best Seller
          </div>
        )}
        {product.isOrganic && (
          <div className="absolute top-3 right-3 bg-olive-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            Organic
          </div>
        )}
        {product.comparePrice && (
          <div className="absolute bottom-3 left-3 bg-terracotta-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            -{Math.round((1 - product.price / product.comparePrice) * 100)}%
          </div>
        )}
      </Link>

      <div className="p-4">
        <span className="text-xs text-terracotta-500 font-medium uppercase tracking-wider">
          {t(`shop.${product.category}`)}
        </span>
        <Link to={`/product/${product.slug}`}>
          <h3 className="font-display font-semibold text-olive-800 mt-1 mb-2 line-clamp-1 hover:text-terracotta-500 transition-colors">
            {product.name[lang]}
          </h3>
        </Link>
        <div className="flex items-center justify-between mt-3">
          <div>
            <span className="text-lg font-bold text-terracotta-600">{formatPrice(product.price)}</span>
            {product.comparePrice && (
              <span className="text-sm text-sand-400 line-through ml-2">{formatPrice(product.comparePrice)}</span>
            )}
          </div>
          <button
            onClick={() => addItem(product)}
            className="bg-olive-700 hover:bg-olive-600 text-white p-2.5 rounded-lg transition-colors"
            title={t('shop.addToCart')}
          >
            <FaShoppingCart size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
