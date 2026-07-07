import { Link } from 'react-router-dom';
import { FaTimes, FaShoppingBag, FaArrowRight } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useI18n } from '../i18n/I18nProvider';
import CartItem from '../components/cart/CartItem';

export default function CartDrawer() {
  const { items, subtotal, isOpen, setIsOpen } = useCart();
  const { t, lang } = useI18n();

  const formatPrice = (price) => `${price.toFixed(2)} ${t('common.mad')}`;

  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/40 z-50" onClick={() => setIsOpen(false)} />}
      <div className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white z-50 shadow-2xl transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between p-4 border-b border-sand-200">
          <h2 className="font-display font-bold text-lg text-olive-800">{t('cart.title')} ({items.length})</h2>
          <button onClick={() => setIsOpen(false)} className="text-sand-400 hover:text-sand-600 p-2">
            <FaTimes size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4" style={{ height: 'calc(100% - 180px)' }}>
          {items.length === 0 ? (
            <div className="text-center py-12">
              <FaShoppingBag className="text-sand-300 text-5xl mx-auto mb-4" />
              <p className="text-sand-500">{t('cart.empty')}</p>
            </div>
          ) : (
            <div>
              {items.map((item) => (
                <CartItem key={item._id} item={item} />
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="absolute bottom-0 left-0 right-0 border-t border-sand-200 bg-white p-4 space-y-3">
            <div className="flex justify-between font-bold text-lg">
              <span>{t('cart.total')}</span>
              <span className="text-terracotta-600">{formatPrice(subtotal)}</span>
            </div>
            <Link
              to="/checkout"
              onClick={() => setIsOpen(false)}
              className={`btn-primary w-full ${lang === 'ar' ? 'flex-row-reverse' : ''}`}
            >
              {t('cart.checkout')}
              <FaArrowRight className={lang === 'ar' ? 'rotate-180' : ''} />
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
