import { NavLink } from 'react-router-dom';
import { FaBox, FaShoppingBag, FaChartBar, FaLeaf, FaCog } from 'react-icons/fa';
import { useI18n } from '../../i18n/I18nProvider';

export default function AdminSidebar() {
  const { t } = useI18n();

  const links = [
    { to: '/admin', icon: FaChartBar, label: t('admin.dashboard'), end: true },
    { to: '/admin/products', icon: FaBox, label: t('admin.products') },
    { to: '/admin/orders', icon: FaShoppingBag, label: t('admin.orders') },
    { to: '/admin/content', icon: FaCog, label: 'Content' }
  ];

  return (
    <aside className="w-64 bg-white border-r border-sand-200 min-h-[calc(100vh-5rem)] hidden lg:block">
      <div className="p-6">
        <div className="flex items-center gap-2 text-olive-800 mb-8">
          <FaLeaf className="text-terracotta-500" size={20} />
          <span className="font-display font-bold text-lg">Admin Panel</span>
        </div>
        <nav className="space-y-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-terracotta-50 text-terracotta-600'
                    : 'text-sand-600 hover:bg-sand-50 hover:text-olive-800'
                }`
              }
            >
              <link.icon size={18} />
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
}
