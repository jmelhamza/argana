import { FaWhatsapp } from 'react-icons/fa';
import { useI18n } from '../../i18n/I18nProvider';

const statuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-blue-100 text-blue-800',
  processing: 'bg-indigo-100 text-indigo-800',
  shipped: 'bg-purple-100 text-purple-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800'
};

export default function OrdersList({ orders, onStatusUpdate }) {
  const { t } = useI18n();

  const formatPrice = (price) => `${price.toFixed(2)} ${t('common.mad')}`;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-sand-200 text-left">
            <th className="pb-3 font-semibold text-sand-700">Order ID</th>
            <th className="pb-3 font-semibold text-sand-700">Customer</th>
            <th className="pb-3 font-semibold text-sand-700">Contact</th>
            <th className="pb-3 font-semibold text-sand-700">Items</th>
            <th className="pb-3 font-semibold text-sand-700">Total</th>
            <th className="pb-3 font-semibold text-sand-700">Payment</th>
            <th className="pb-3 font-semibold text-sand-700">Status</th>
            <th className="pb-3 font-semibold text-sand-700">Date</th>
            <th className="pb-3 font-semibold text-sand-700">Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.length === 0 ? (
            <tr>
              <td colSpan={9} className="py-12 text-center text-sand-500">No orders yet</td>
            </tr>
          ) : (
            orders.map((order) => (
              <tr key={order._id} className="border-b border-sand-100 hover:bg-sand-50 transition-colors">
                <td className="py-4 font-mono text-xs text-sand-600">#{order._id.slice(-8)}</td>
                <td className="py-4">
                  <div className="font-medium text-olive-800">{order.shippingAddress?.fullName}</div>
                  <div className="text-xs text-sand-500">{order.shippingAddress?.phone}</div>
                </td>
                <td className="py-4">
                  {order.contactWhatsapp ? (
                    <a href={`https://wa.me/${order.contactWhatsapp.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-green-600 hover:text-green-700 text-xs font-medium">
                      <FaWhatsapp size={14} />
                      Contact
                    </a>
                  ) : (
                    <span className="text-xs text-sand-400">—</span>
                  )}
                </td>
                <td className="py-4">{order.items?.length} items</td>
                <td className="py-4 font-semibold">{formatPrice(order.total)}</td>
                <td className="py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    order.paymentStatus === 'paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {order.paymentMethod} / {order.paymentStatus}
                  </span>
                </td>
                <td className="py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[order.orderStatus] || ''}`}>
                    {t(`admin.${order.orderStatus}`)}
                  </span>
                </td>
                <td className="py-4 text-sand-500 text-xs">
                  {new Date(order.createdAt).toLocaleDateString()}
                </td>
                <td className="py-4">
                  <select
                    value={order.orderStatus}
                    onChange={(e) => onStatusUpdate(order._id, e.target.value)}
                    className="text-xs border border-sand-300 rounded px-2 py-1 focus:ring-2 focus:ring-terracotta-300 outline-none"
                  >
                    {statuses.map((s) => (
                      <option key={s} value={s}>{t(`admin.${s}`)}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
