import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUser, FaBox, FaHeart, FaSignOutAlt, FaLeaf } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../i18n/I18nProvider';
import { fetchMyOrders, updateProfile } from '../utils/api';
import toast from 'react-hot-toast';

export default function Account() {
  const { user, logout, updateUser } = useAuth();
  const { t, lang } = useI18n();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState(user?.name || '');

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    if (activeTab === 'orders') {
      setLoading(true);
      fetchMyOrders().then((res) => setOrders(res.data)).catch(() => {}).finally(() => setLoading(false));
    }
  }, [activeTab, user]);

  const handleSave = async () => {
    try {
      const { data } = await updateProfile({ name });
      updateUser(data);
      toast.success(t('account.saved'));
    } catch { toast.error(t('common.error')); }
  };

  const tabs = [
    { id: 'profile', icon: FaUser, label: t('account.profile') },
    { id: 'orders', icon: FaBox, label: t('account.orders') },
    { id: 'wishlist', icon: FaHeart, label: t('account.wishlist') }
  ];

  const formatPrice = (price) => `${price.toFixed(2)} ${t('common.mad')}`;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <h1 className="section-title mb-8">{t('account.title')}</h1>

      <div className="flex flex-wrap gap-2 mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab.id ? 'bg-terracotta-500 text-white' : 'bg-sand-100 text-sand-600 hover:bg-sand-200'
            }`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
        <button onClick={() => { logout(); navigate('/'); }} className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-sand-100 text-red-500 hover:bg-red-50 ml-auto transition-colors">
          <FaSignOutAlt size={16} />
          {t('nav.logout')}
        </button>
      </div>

      {activeTab === 'profile' && (
        <div className="bg-white rounded-xl shadow-sm p-6 max-w-lg">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-terracotta-100 rounded-full flex items-center justify-center">
              <FaUser className="text-terracotta-500 text-2xl" />
            </div>
            <div>
              <p className="font-display font-semibold text-lg text-olive-800">{user?.name}</p>
              <p className="text-sand-500 text-sm">{user?.email}</p>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-sand-700 mb-1">{t('auth.name')}</label>
              <input value={name} onChange={(e) => setName(e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-sand-700 mb-1">{t('auth.email')}</label>
              <input value={user?.email} disabled className="input-field bg-sand-50" />
            </div>
            <button onClick={handleSave} className="btn-primary">{t('account.saveChanges')}</button>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          {loading ? (
            <div className="text-center py-8 text-sand-500">{t('common.loading')}</div>
          ) : orders.length === 0 ? (
            <div className="text-center py-12">
              <FaBox className="text-sand-300 text-5xl mx-auto mb-4" />
              <p className="text-sand-500 mb-4">{t('account.noOrders')}</p>
              <Link to="/shop" className="btn-primary">{t('account.browseProducts')}</Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order._id} className="border border-sand-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs text-sand-500">#{order._id.slice(-8)}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      order.orderStatus === 'delivered' ? 'bg-green-100 text-green-700' :
                      order.orderStatus === 'cancelled' ? 'bg-red-100 text-red-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {t(`admin.${order.orderStatus}`)}
                    </span>
                  </div>
                  <div className="text-sm text-sand-600 mb-2">
                    {order.items.map((item) => item.name?.[lang] || item.name).join(', ')}
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-olive-800">{formatPrice(order.total)}</span>
                    <span className="text-sand-500">{new Date(order.createdAt).toLocaleDateString()}</span>
                  </div>
                  {order.contactWhatsapp && (
                    <div className="text-xs text-sand-400 mt-2 flex items-center gap-1">
                      Contact: {order.contactWhatsapp}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'wishlist' && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          {user?.wishlist?.length === 0 ? (
            <div className="text-center py-12">
              <FaHeart className="text-sand-300 text-5xl mx-auto mb-4" />
              <p className="text-sand-500 mb-4">{t('account.noWishlist')}</p>
              <Link to="/shop" className="btn-primary">{t('account.browseProducts')}</Link>
            </div>
          ) : (
            <p className="text-sand-500">{t('common.loading')}</p>
          )}
        </div>
      )}
    </div>
  );
}
