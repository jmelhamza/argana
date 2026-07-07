import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaLock, FaTruck, FaMoneyBillWave } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../i18n/I18nProvider';
import { createOrder } from '../utils/api';
import toast from 'react-hot-toast';

export default function Checkout() {
  const { t, lang } = useI18n();
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const paymentMethod = 'cod';
  const [loading, setLoading] = useState(false);
  const [contactWhatsapp, setContactWhatsapp] = useState('');
  const [form, setForm] = useState({
    fullName: user?.name || '',
    phone: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'Morocco',
    notes: ''
  });

  if (!user) {
    navigate('/login');
    return null;
  }

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  const formatPrice = (price) => `${price.toFixed(2)} ${t('common.mad')}`;

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const orderData = {
      contactWhatsapp,
      items: items.map((item) => ({
        product: item._id,
        name: item.name?.en || item.name,
        quantity: item.quantity,
        price: item.price,
        image: item.images?.[0]
      })),
      shippingAddress: form,
      paymentMethod,
      subtotal,
      shippingCost: 0,
      total: subtotal
    };

    try {
      orderData.paymentStatus = 'pending';

      await createOrder(orderData);
      clearCart();
      toast.success('Order placed successfully!');
      navigate('/account');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Order failed');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full px-4 py-3 border border-sand-300 rounded-lg focus:ring-2 focus:ring-terracotta-300 focus:border-terracotta-400 outline-none bg-white text-sm";

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <h1 className="section-title mb-8">{t('checkout.title')}</h1>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm p-6 space-y-4">
            <h2 className="font-display font-semibold text-lg text-olive-800 flex items-center gap-2">
              <FaTruck className="text-terracotta-500" />
              {t('checkout.shippingInfo')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-sand-700 mb-1">{t('checkout.fullName')}</label>
                <input value={form.fullName} onChange={(e) => handleChange('fullName', e.target.value)} className={inputClass} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-sand-700 mb-1">{t('checkout.phone')}</label>
                <input type="tel" value={form.phone} onChange={(e) => handleChange('phone', e.target.value)} className={inputClass} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-sand-700 mb-1">
                  {t('checkout.whatsapp')} <span className="text-terracotta-500 font-bold">*</span>
                </label>
                <input type="tel" value={contactWhatsapp} onChange={(e) => setContactWhatsapp(e.target.value)} className={inputClass} placeholder="+212 6XX-XXXXXX" required />
                <p className="text-xs text-sand-500 mt-1">{t('checkout.whatsappHint')}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-sand-700 mb-1">{t('checkout.country')}</label>
                <input value={form.country} onChange={(e) => handleChange('country', e.target.value)} className={inputClass} required />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-sand-700 mb-1">{t('checkout.street')}</label>
                <input value={form.street} onChange={(e) => handleChange('street', e.target.value)} className={inputClass} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-sand-700 mb-1">{t('checkout.city')}</label>
                <input value={form.city} onChange={(e) => handleChange('city', e.target.value)} className={inputClass} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-sand-700 mb-1">{t('checkout.state')}</label>
                <input value={form.state} onChange={(e) => handleChange('state', e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="block text-sm font-medium text-sand-700 mb-1">{t('checkout.zipCode')}</label>
                <input value={form.zipCode} onChange={(e) => handleChange('zipCode', e.target.value)} className={inputClass} />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-sand-700 mb-1">{t('checkout.notes')}</label>
                <textarea value={form.notes} onChange={(e) => handleChange('notes', e.target.value)} className={inputClass} rows={2} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 space-y-4">
            <h2 className="font-display font-semibold text-lg text-olive-800 flex items-center gap-2">
              <FaMoneyBillWave className="text-terracotta-500" />
              {t('checkout.paymentMethod')}
            </h2>
            <div className="bg-sand-50 rounded-lg p-4">
              <p className="font-medium text-olive-800 text-sm flex items-center gap-2">
                <FaMoneyBillWave className="text-terracotta-500" />
                {t('checkout.cod')}
              </p>
              <p className="text-xs text-sand-500 mt-1">Pay when you receive your order</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm p-6 space-y-4 sticky top-24">
            <h3 className="font-display font-semibold text-lg text-olive-800">{t('checkout.orderSummary')}</h3>
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item._id} className="flex justify-between text-sm">
                  <span className="text-sand-700">{item.name?.[lang]} x{item.quantity}</span>
                  <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <hr className="border-sand-200" />
            <div className="flex justify-between font-bold text-lg">
              <span>{t('cart.total')}</span>
              <span className="text-terracotta-600">{formatPrice(subtotal)}</span>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full">
              <FaLock size={16} />
              {loading ? t('common.loading') : t('checkout.placeOrder')}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
