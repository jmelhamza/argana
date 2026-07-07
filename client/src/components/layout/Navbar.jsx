import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaUser, FaBars, FaTimes, FaSearch, FaLeaf } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useI18n } from '../../i18n/I18nProvider';

export default function Navbar() {
  const { t, lang, setLang } = useI18n();
  const { user, logout } = useAuth();
  const { itemCount, setIsOpen } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setSearchOpen(false);
    }
  };

  const navLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/shop', label: t('nav.shop') },
    { path: '/about', label: t('nav.about') },
    { path: '/contact', label: t('nav.contact') }
  ];

  return (
    <nav className="bg-white shadow-sm border-b border-sand-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <button
            className="md:hidden text-sand-700 p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>

          <Link to="/" className="flex items-center gap-2 text-olive-800 hover:text-olive-600 transition-colors">
            <FaLeaf size={28} className="text-terracotta-500" />
            <span className="font-display text-xl md:text-2xl font-bold tracking-tight">
              Argana <span className="text-terracotta-500">Heritage</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-sand-700 hover:text-terracotta-500 font-medium transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-terracotta-500 after:transition-all hover:after:w-full"
              >
                {link.label}
              </Link>
            ))}
            {user?.role === 'admin' && (
              <Link
                to="/admin"
                className="text-terracotta-600 hover:text-terracotta-500 font-semibold transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-terracotta-500 after:transition-all hover:after:w-full"
              >
                {t('nav.admin')}
              </Link>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => setSearchOpen(!searchOpen)} className="text-sand-600 hover:text-terracotta-500 p-2 transition-colors">
              <FaSearch size={18} />
            </button>

            <button onClick={() => setIsOpen(true)} className="relative text-sand-600 hover:text-terracotta-500 p-2 transition-colors">
              <FaShoppingCart size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-terracotta-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </button>

            {user ? (
              <Link to="/account" className="hidden sm:flex items-center gap-1 text-sand-600 hover:text-terracotta-500 p-2 transition-colors">
                <FaUser size={18} />
                <span className="text-sm font-medium">{user.name.split(' ')[0]}</span>
              </Link>
            ) : (
              <Link to="/login" className="hidden sm:inline-flex btn-primary text-sm py-2 px-4">
                {t('nav.login')}
              </Link>
            )}

            <button
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="text-xs font-bold text-olive-700 bg-olive-50 hover:bg-olive-100 border border-olive-200 px-2 py-1.5 rounded-md transition-colors uppercase tracking-wider"
            >
              {lang === 'en' ? 'عربي' : 'EN'}
            </button>
          </div>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-sand-200 bg-white py-3 px-4">
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto flex gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('nav.search')}
              className="input-field flex-1"
              autoFocus
            />
            <button type="submit" className="btn-primary py-2">
              <FaSearch size={16} />
            </button>
          </form>
        </div>
      )}

      {mobileOpen && (
        <div className="md:hidden border-t border-sand-200 bg-white">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className="block text-sand-700 hover:text-terracotta-500 font-medium py-2 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <hr className="border-sand-200" />
            {user ? (
              <>
                <Link to="/account" onClick={() => setMobileOpen(false)} className="block text-sand-700 hover:text-terracotta-500 font-medium py-2">
                  {t('nav.account')}
                </Link>
                {user.role === 'admin' && (
                  <Link to="/admin" onClick={() => setMobileOpen(false)} className="block text-sand-700 hover:text-terracotta-500 font-medium py-2">
                    {t('nav.admin')}
                  </Link>
                )}
                <button onClick={() => { logout(); setMobileOpen(false); }} className="block text-sand-700 hover:text-terracotta-500 font-medium py-2">
                  {t('nav.logout')}
                </button>
              </>
            ) : (
              <Link to="/login" onClick={() => setMobileOpen(false)} className="block text-terracotta-500 font-medium py-2">
                {t('nav.login')}
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
