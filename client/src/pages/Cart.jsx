import { Link } from 'react-router-dom';
import { FaShoppingBag, FaArrowRight } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useI18n } from '../i18n/I18nProvider';
import CartItem from '../components/cart/CartItem';

export default function Cart() {
  const { items, subtotal } = useCart();
  const { t, lang } = useI18n();

  const formatPrice = (price) => `${price.toFixed(2)} ${t('common.mad')}`;

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <FaShoppingBag className="text-sand-300 text-6xl mx-auto mb-6" />
        <h1 className="text-2xl font-display font-bold text-olive-800 mb-2">{t('cart.empty')}</h1>
        <p className="text-sand-600 mb-8">{t('cart.emptyMsg')}</p>
        <Link to="/shop" className="btn-primary">{t('cart.startShopping')}</Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <h1 className="section-title mb-8">{t('cart.title')}</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm p-6">
            {items.map((item) => (
              <CartItem key={item._id} item={item} />
            ))}
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm p-6 space-y-4 sticky top-24">
            <h3 className="font-display font-semibold text-lg text-olive-800">{t('cart.estimatedTotal')}</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-sand-600">
                <span>{t('cart.subtotal')}</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sand-600">
                <span>{t('cart.shipping')}</span>
                <span className="text-green-600 font-medium">{t('cart.free')}</span>
              </div>
              <hr className="border-sand-200" />
              <div className="flex justify-between font-bold text-lg text-olive-800">
                <span>{t('cart.total')}</span>
                <span className="text-terracotta-600">{formatPrice(subtotal)}</span>
              </div>
            </div>
            <Link to="/checkout" className={`btn-primary w-full ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
              {t('cart.checkout')}
              <FaArrowRight className={lang === 'ar' ? 'rotate-180' : ''} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
