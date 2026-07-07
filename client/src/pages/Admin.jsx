import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { FaBox, FaShoppingBag, FaPlus, FaChartBar, FaLeaf } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../i18n/I18nProvider';
import { fetchProducts, createProduct, updateProduct, deleteProduct, fetchAllOrders, updateOrderStatus } from '../utils/api';
import AdminSidebar from '../components/admin/AdminSidebar';
import ProductForm from '../components/admin/ProductForm';
import OrdersList from '../components/admin/OrdersList';
import ContentManager from '../components/admin/ContentManager';
import toast from 'react-hot-toast';

function Dashboard() {
  const { t } = useI18n();
  const [stats, setStats] = useState({ products: 0, orders: 0, revenue: 0 });

  useEffect(() => {
    fetchProducts({ limit: 1 }).then((r) => setStats((s) => ({ ...s, products: r.data.total })));
    fetchAllOrders({ limit: 1 }).then((r) => {
      const orders = r.data.orders;
      setStats((s) => ({
        ...s,
        orders: r.data.total,
        revenue: orders.reduce((sum, o) => sum + (o.paymentStatus === 'paid' ? o.total : 0), 0)
      }));
    });
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-display font-bold text-olive-800 mb-6">{t('admin.dashboard')}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-terracotta-500">
          <div className="flex items-center gap-3">
            <FaBox className="text-terracotta-500 text-2xl" />
            <div>
              <p className="text-3xl font-bold text-olive-800">{stats.products}</p>
              <p className="text-sm text-sand-500">{t('admin.products')}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-olive-500">
          <div className="flex items-center gap-3">
            <FaShoppingBag className="text-olive-500 text-2xl" />
            <div>
              <p className="text-3xl font-bold text-olive-800">{stats.orders}</p>
              <p className="text-sm text-sand-500">{t('admin.orders')}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-gold-500">
          <div className="flex items-center gap-3">
            <FaChartBar className="text-gold-500 text-2xl" />
            <div>
              <p className="text-3xl font-bold text-olive-800">{stats.revenue.toFixed(0)} MAD</p>
              <p className="text-sm text-sand-500">{t('admin.dashboard')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductsManagement() {
  const { t } = useI18n();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const load = () => {
    setLoading(true);
    fetchProducts({ limit: 100 }).then((r) => setProducts(r.data.products)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (data) => {
    try {
      await createProduct(data);
      toast.success('Product created!');
      setShowForm(false);
      load();
    } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
  };

  const handleUpdate = async (data) => {
    try {
      await updateProduct(editing._id, data);
      toast.success('Product updated!');
      setEditing(null);
      load();
    } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
  };

  const handleDelete = async (id) => {
    if (!confirm(t('admin.confirmDelete'))) return;
    try {
      await deleteProduct(id);
      toast.success('Product deleted!');
      load();
    } catch (err) { toast.error('Error'); }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-display font-bold text-olive-800">{t('admin.products')}</h2>
        <button onClick={() => { setEditing(null); setShowForm(!showForm); }} className="btn-primary text-sm py-2">
          <FaPlus size={14} />
          {t('admin.addProduct')}
        </button>
      </div>

      {(showForm || editing) && (
        <div className="mb-8 bg-white rounded-xl shadow-sm p-6">
          <h3 className="font-display font-semibold text-lg text-olive-800 mb-4">
            {editing ? t('admin.editProduct') : t('admin.addProduct')}
          </h3>
          <ProductForm
            product={editing}
            onSubmit={editing ? handleUpdate : handleCreate}
            onCancel={() => { setShowForm(false); setEditing(null); }}
          />
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="text-center py-12 text-sand-500">{t('common.loading')}</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-sand-50">
              <tr>
                <th className="text-left p-4 font-semibold text-sand-700">Product</th>
                <th className="text-left p-4 font-semibold text-sand-700">{t('admin.price')}</th>
                <th className="text-left p-4 font-semibold text-sand-700">{t('shop.category')}</th>
                <th className="text-left p-4 font-semibold text-sand-700">{t('admin.stock')}</th>
                <th className="text-left p-4 font-semibold text-sand-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id} className="border-t border-sand-100 hover:bg-sand-50">
                  <td className="p-4">
                    <div className="font-medium text-olive-800">{p.name?.en}</div>
                    <div className="text-xs text-sand-500" dir="rtl">{p.name?.ar}</div>
                  </td>
                  <td className="p-4 font-semibold">{p.price} MAD</td>
                  <td className="p-4 text-sand-600">{p.category}</td>
                  <td className="p-4">{p.stock}</td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button onClick={() => { setEditing(p); setShowForm(true); }} className="text-terracotta-500 hover:text-terracotta-600 text-sm font-medium">
                        {t('admin.editProduct')}
                      </button>
                      <button onClick={() => handleDelete(p._id)} className="text-red-500 hover:text-red-600 text-sm font-medium">
                        {t('admin.deleteProduct')}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function OrdersManagement() {
  const { t } = useI18n();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    fetchAllOrders({ limit: 100 }).then((r) => setOrders(r.data.orders)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleStatus = async (id, status) => {
    try {
      await updateOrderStatus(id, { status });
      toast.success('Order status updated!');
      load();
    } catch { toast.error('Error'); }
  };

  return (
    <div>
      <h2 className="text-2xl font-display font-bold text-olive-800 mb-6">{t('admin.orderManagement')}</h2>
      <div className="bg-white rounded-xl shadow-sm p-6">
        {loading ? (
          <div className="text-center py-12 text-sand-500">{t('common.loading')}</div>
        ) : (
          <OrdersList orders={orders} onStatusUpdate={handleStatus} />
        )}
      </div>
    </div>
  );
}

export default function Admin() {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user || user.role !== 'admin') {
    navigate('/');
    return null;
  }

  return (
    <div className="flex">
      <AdminSidebar />
      <div className="flex-1 p-6 lg:p-8 bg-sand-50 min-h-screen">
        <Routes>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<ProductsManagement />} />
          <Route path="orders" element={<OrdersManagement />} />
          <Route path="content" element={<ContentManager />} />
        </Routes>
      </div>
    </div>
  );
}
