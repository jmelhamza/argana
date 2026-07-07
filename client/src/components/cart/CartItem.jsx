import { FaTrash, FaMinus, FaPlus, FaLeaf } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import { useI18n } from '../../i18n/I18nProvider';
import { Link } from 'react-router-dom';

export default function CartItem({ item }) {
  const { updateQuantity, removeItem } = useCart();
  const { t, lang } = useI18n();

  const formatPrice = (price) => `${price.toFixed(2)} ${t('common.mad')}`;

  return (
    <div className="flex items-center gap-4 py-4 border-b border-sand-100 last:border-0">
      <Link to={`/product/${item.slug}`} className="shrink-0 w-20 h-20 bg-sand-100 rounded-lg overflow-hidden flex items-center justify-center">
        {item.images?.[0] ? (
          <img src={item.images[0]} alt={item.name?.[lang]} className="w-full h-full object-cover" />
        ) : (
          <FaLeaf className="text-sand-300 text-2xl" />
        )}
      </Link>

      <div className="flex-1 min-w-0">
        <Link to={`/product/${item.slug}`} className="font-medium text-olive-800 hover:text-terracotta-500 transition-colors line-clamp-1">
          {item.name?.[lang]}
        </Link>
        <p className="text-sm text-sand-500">{item.weight}</p>
        <p className="font-semibold text-terracotta-600 mt-1">{formatPrice(item.price)}</p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => updateQuantity(item._id, item.quantity - 1)}
          className="p-1.5 text-sand-500 hover:text-terracotta-500 hover:bg-sand-100 rounded transition-colors"
        >
          <FaMinus size={12} />
        </button>
        <span className="w-8 text-center font-medium">{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item._id, item.quantity + 1)}
          className="p-1.5 text-sand-500 hover:text-terracotta-500 hover:bg-sand-100 rounded transition-colors"
        >
          <FaPlus size={12} />
        </button>
      </div>

      <div className="text-right min-w-[80px]">
        <p className="font-bold text-olive-800">{formatPrice(item.price * item.quantity)}</p>
      </div>

      <button
        onClick={() => removeItem(item._id)}
        className="text-sand-400 hover:text-red-500 p-2 transition-colors"
        title={t('cart.remove')}
      >
        <FaTrash size={14} />
      </button>
    </div>
  );
}
