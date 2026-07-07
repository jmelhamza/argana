import { useI18n } from '../../i18n/I18nProvider';

const categories = [
  { value: '', labelKey: 'shop.all' },
  { value: 'raw-kernels', labelKey: 'shop.rawKernels' },
  { value: 'cosmetic-oil', labelKey: 'shop.cosmeticOil' },
  { value: 'culinary-oil', labelKey: 'shop.culinaryOil' },
  { value: 'amlou', labelKey: 'shop.amlou' }
];

const sortOptions = [
  { value: '', labelKey: 'shop.newest' },
  { value: 'price-asc', labelKey: 'shop.priceLow' },
  { value: 'price-desc', labelKey: 'shop.priceHigh' }
];

export default function Filters({ category, setCategory, sort, setSort }) {
  const { t, lang } = useI18n();

  return (
    <div className={`flex flex-col sm:flex-row gap-4 ${lang === 'ar' ? 'sm:flex-row-reverse' : ''}`}>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setCategory(cat.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              category === cat.value
                ? 'bg-terracotta-500 text-white'
                : 'bg-sand-100 text-sand-700 hover:bg-sand-200'
            }`}
          >
            {t(cat.labelKey)}
          </button>
        ))}
      </div>

      <div className="sm:ml-auto">
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="input-field text-sm py-2 px-3 min-w-[160px]"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {t('shop.sortBy')}: {t(opt.labelKey)}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
