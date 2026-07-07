import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaShoppingCart, FaLeaf, FaCheck, FaTruck, FaShieldAlt, FaHeart, FaRegHeart, FaMinus, FaPlus, FaArrowRight } from 'react-icons/fa';
import { useI18n } from '../i18n/I18nProvider';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { fetchProduct, toggleWishlist, fetchProducts } from '../utils/api';
import ProductCard from '../components/shop/ProductCard';
import Spinner from '../components/common/Spinner';
import toast from 'react-hot-toast';

export default function ProductDetail() {
  const { slug } = useParams();
  const { t, lang } = useI18n();
  const { addItem } = useCart();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [inWishlist, setInWishlist] = useState(false);

  useEffect(() => {
    setLoading(true);
    setQuantity(1);
    fetchProduct(slug)
      .then((res) => {
        setProduct(res.data);
        if (user) {
          setInWishlist(user.wishlist?.includes(res.data._id));
        }
        return fetchProducts({ category: res.data.category, limit: 4 });
      })
      .then((res) => setRelated(res.data.products.filter((p) => p.slug !== slug).slice(0, 3)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [slug, user]);

  const handleWishlist = async () => {
    if (!user) return toast.error('Please sign in first');
    try {
      await toggleWishlist(product._id);
      setInWishlist(!inWishlist);
      toast.success(inWishlist ? 'Removed from wishlist' : 'Added to wishlist');
    } catch { toast.error('Something went wrong'); }
  };

  if (loading) return <Spinner />;
  if (!product) return <div className="text-center py-20">{t('common.error')}</div>;

  const formatPrice = (price) => `${price.toFixed(2)} ${t('common.mad')}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <nav className="text-sm text-sand-500 mb-6">
        <Link to="/" className="hover:text-terracotta-500">{t('nav.home')}</Link>
        <span className="mx-2">/</span>
        <Link to="/shop" className="hover:text-terracotta-500">{t('nav.shop')}</Link>
        <span className="mx-2">/</span>
        <span className="text-sand-800">{product.name[lang]}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="aspect-square bg-gradient-to-br from-sand-100 to-olive-50 rounded-2xl overflow-hidden">
          {product.images?.[0] ? (
            <img src={product.images[0]} alt={product.name[lang]} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <FaLeaf className="text-sand-300 text-8xl" />
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <span className="text-terracotta-500 text-sm font-semibold uppercase tracking-wider">
              {t(`shop.${product.category}`)}
            </span>
            <h1 className="text-3xl lg:text-4xl font-display font-bold text-olive-800 mt-2">
              {product.name[lang]}
            </h1>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-terracotta-600">{formatPrice(product.price)}</span>
            {product.comparePrice && (
              <span className="text-lg text-sand-400 line-through">{formatPrice(product.comparePrice)}</span>
            )}
          </div>

          <div className="flex items-center gap-4 text-sm text-sand-600">
            <span className="flex items-center gap-1"><FaCheck className="text-green-500" /> {t('product.freeShipping')}</span>
            <span className="flex items-center gap-1"><FaShieldAlt className="text-terracotta-500" /> {t('product.securePayment')}</span>
          </div>

          <p className="text-sand-700 leading-relaxed">{product.description[lang]}</p>

          <div className="flex items-center gap-4">
            <div className="flex items-center border border-sand-300 rounded-lg">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:bg-sand-50 transition-colors">
                <FaMinus size={14} />
              </button>
              <span className="px-4 font-medium min-w-[40px] text-center">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="p-3 hover:bg-sand-50 transition-colors">
                <FaPlus size={14} />
              </button>
            </div>
            <button onClick={() => { addItem(product, quantity); }} className="btn-primary flex-1">
              <FaShoppingCart size={18} />
              {t('product.addToCart')}
            </button>
            <button onClick={handleWishlist} className="p-3 border border-sand-300 rounded-lg hover:bg-sand-50 transition-colors">
              {inWishlist ? <FaHeart className="text-red-500" size={20} /> : <FaRegHeart size={20} />}
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {product.isOrganic && <span className="bg-olive-100 text-olive-700 text-sm px-3 py-1 rounded-full">100% Organic</span>}
            {product.isBestSeller && <span className="bg-gold-100 text-gold-700 text-sm px-3 py-1 rounded-full">Best Seller</span>}
          </div>

          {product.benefits?.length > 0 && (
            <div>
              <h3 className="font-display font-semibold text-olive-800 mb-3">{t('product.benefits')}</h3>
              <ul className="space-y-2">
                {product.benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-2 text-sand-700">
                    <FaCheck className="text-terracotta-500 mt-1 shrink-0" size={14} />
                    <span>{b[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {product.originStory?.[lang] && (
            <div className="bg-sand-100 rounded-xl p-4">
              <h3 className="font-display font-semibold text-olive-800 mb-2">{t('product.origin')}</h3>
              <p className="text-sand-700 text-sm">{product.originStory[lang]}</p>
            </div>
          )}

          {product.howToUse?.[lang] && (
            <div>
              <h3 className="font-display font-semibold text-olive-800 mb-2">{t('product.howToUse')}</h3>
              <p className="text-sand-700 text-sm">{product.howToUse[lang]}</p>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-display font-bold text-olive-800">{t('product.youMayAlso')}</h2>
            <Link to="/shop" className="text-terracotta-500 hover:text-terracotta-600 font-medium text-sm flex items-center gap-1">
              {t('home.heroCta')} <FaArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}
