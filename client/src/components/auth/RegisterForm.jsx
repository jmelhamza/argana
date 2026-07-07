import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaLeaf, FaUser, FaEnvelope, FaLock } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { useI18n } from '../../i18n/I18nProvider';
import toast from 'react-hot-toast';

export default function RegisterForm() {
  const { t } = useI18n();
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(name, email, password);
      toast.success('Account created!');
      window.location.href = '/';
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <FaLeaf className="text-terracotta-500 text-4xl mx-auto mb-4" />
          <h2 className="text-3xl font-display font-bold text-olive-800">{t('auth.register')}</h2>
        </div>

        <form onSubmit={handleSubmit} className="card p-8 space-y-5">
          <div>
            <label className="block text-sm font-medium text-sand-700 mb-2">{t('auth.name')}</label>
            <div className="relative">
              <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-sand-400" />
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input-field pl-10" required />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-sand-700 mb-2">{t('auth.email')}</label>
            <div className="relative">
              <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-sand-400" />
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field pl-10" required />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-sand-700 mb-2">{t('auth.password')}</label>
            <div className="relative">
              <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-sand-400" />
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input-field pl-10" minLength={6} required />
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? t('common.loading') : t('auth.register')}
          </button>

          <p className="text-center text-sm text-sand-600">
            {t('auth.hasAccount')}{' '}
            <Link to="/login" className="text-terracotta-500 hover:text-terracotta-600 font-medium">
              {t('auth.signIn')}
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
