import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useI18n } from '../i18n/I18nProvider';
import { fetchProducts } from '../utils/api';
import Filters from '../components/shop/Filters';
import ProductGrid from '../components/shop/ProductGrid';
import Spinner from '../components/common/Spinner';

export default function Shop() {
  const { t } = useI18n();
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || '');
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const params = {};
    if (category) params.category = category;
    if (sort) params.sort = sort;
    if (search) params.search = search;
    params.page = page;
    setSearchParams(params);

    setLoading(true);
    fetchProducts(params)
      .then((res) => {
        setProducts(res.data.products);
        setTotalPages(res.data.pages);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [category, sort, search, page]);

  useEffect(() => {
    const q = searchParams.get('search');
    if (q) setSearch(q);
  }, [searchParams]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="text-center mb-8">
        <h1 className="section-title">{t('shop.title')}</h1>
        <p className="section-subtitle">{t('shop.subtitle')}</p>
      </div>

      {search && (
        <div className="text-center mb-6">
          <p className="text-sand-600">
            Search results for: <span className="font-semibold text-olive-800">"{search}"</span>
            <button onClick={() => { setSearch(''); setPage(1); }} className="ml-2 text-terracotta-500 hover:text-terracotta-600 text-sm">
              Clear
            </button>
          </p>
        </div>
      )}

      <Filters category={category} setCategory={(c) => { setCategory(c); setPage(1); }} sort={sort} setSort={(s) => { setSort(s); setPage(1); }} />

      <div className="mt-8">
        {loading ? (
          <Spinner />
        ) : products.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-sand-500 text-lg">{t('common.error')}</p>
          </div>
        ) : (
          <>
            <ProductGrid products={products} />
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-4 mt-12">
                <button
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="btn-outline disabled:opacity-30"
                >
                  Previous
                </button>
                <span className="text-sm text-sand-600">
                  Page {page} of {totalPages}
                </span>
                <button
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  className="btn-outline disabled:opacity-30"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
