import { useState } from 'react';
import { useI18n } from '../../i18n/I18nProvider';

const categories = [
  { value: 'raw-kernels', label: 'Raw Kernels' },
  { value: 'cosmetic-oil', label: 'Cosmetic Oil' },
  { value: 'culinary-oil', label: 'Culinary Oil' },
  { value: 'amlou', label: 'Amlou' }
];

export default function ProductForm({ product, onSubmit, onCancel }) {
  const { t } = useI18n();
  const [form, setForm] = useState({
    name: { en: product?.name?.en || '', ar: product?.name?.ar || '' },
    slug: product?.slug || '',
    description: { en: product?.description?.en || '', ar: product?.description?.ar || '' },
    category: product?.category || '',
    price: product?.price || '',
    comparePrice: product?.comparePrice || '',
    images: product?.images?.[0] || '',
    unit: product?.unit || '',
    weight: product?.weight || '',
    stock: product?.stock || '',
    isOrganic: product?.isOrganic ?? true,
    isBestSeller: product?.isBestSeller ?? false
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleNestedChange = (field, lang, value) => {
    setForm((prev) => ({ ...prev, [field]: { ...prev[field], [lang]: value } }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      images: form.images ? [form.images] : [],
      price: Number(form.price),
      comparePrice: form.comparePrice ? Number(form.comparePrice) : undefined,
      stock: Number(form.stock) || 100
    });
  };

  const inputClass = "w-full px-3 py-2 border border-sand-300 rounded-lg text-sm focus:ring-2 focus:ring-terracotta-300 focus:border-terracotta-400 outline-none";

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-sand-700 mb-1">Name (English)</label>
          <input value={form.name.en} onChange={(e) => handleNestedChange('name', 'en', e.target.value)} className={inputClass} required />
        </div>
        <div>
          <label className="block text-sm font-medium text-sand-700 mb-1">Name (Arabic)</label>
          <input value={form.name.ar} onChange={(e) => handleNestedChange('name', 'ar', e.target.value)} className={inputClass} dir="rtl" required />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-sand-700 mb-1">Slug</label>
        <input value={form.slug} onChange={(e) => handleChange('slug', e.target.value)} className={inputClass} placeholder="product-slug" required />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-sand-700 mb-1">Description (English)</label>
          <textarea value={form.description.en} onChange={(e) => handleNestedChange('description', 'en', e.target.value)} className={inputClass} rows={3} required />
        </div>
        <div>
          <label className="block text-sm font-medium text-sand-700 mb-1">Description (Arabic)</label>
          <textarea value={form.description.ar} onChange={(e) => handleNestedChange('description', 'ar', e.target.value)} className={inputClass} rows={3} dir="rtl" required />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-sand-700 mb-1">Category</label>
          <select value={form.category} onChange={(e) => handleChange('category', e.target.value)} className={inputClass} required>
            <option value="">Select...</option>
            {categories.map((cat) => (
              <option key={cat.value} value={cat.value}>{cat.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-sand-700 mb-1">Price (MAD)</label>
          <input type="number" value={form.price} onChange={(e) => handleChange('price', e.target.value)} className={inputClass} min="0" step="0.01" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-sand-700 mb-1">Compare Price</label>
          <input type="number" value={form.comparePrice} onChange={(e) => handleChange('comparePrice', e.target.value)} className={inputClass} min="0" step="0.01" />
        </div>
        <div>
          <label className="block text-sm font-medium text-sand-700 mb-1">Stock</label>
          <input type="number" value={form.stock} onChange={(e) => handleChange('stock', e.target.value)} className={inputClass} min="0" />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-sand-700 mb-1">Unit</label>
          <input value={form.unit} onChange={(e) => handleChange('unit', e.target.value)} className={inputClass} placeholder="kg, g, ml" />
        </div>
        <div>
          <label className="block text-sm font-medium text-sand-700 mb-1">Weight</label>
          <input value={form.weight} onChange={(e) => handleChange('weight', e.target.value)} className={inputClass} placeholder="1kg, 500g" />
        </div>
        <div>
          <label className="block text-sm font-medium text-sand-700 mb-1">Image URL</label>
          <input value={form.images} onChange={(e) => handleChange('images', e.target.value)} className={inputClass} placeholder="https://..." />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={form.isOrganic} onChange={(e) => handleChange('isOrganic', e.target.checked)} className="rounded text-terracotta-500" />
          Organic
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={form.isBestSeller} onChange={(e) => handleChange('isBestSeller', e.target.checked)} className="rounded text-terracotta-500" />
          Best Seller
        </label>
      </div>

      <div className="flex items-center gap-4 pt-4 border-t border-sand-200">
        <button type="submit" className="btn-primary">{t('admin.save')}</button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-outline">{t('admin.cancel')}</button>
        )}
      </div>
    </form>
  );
}
