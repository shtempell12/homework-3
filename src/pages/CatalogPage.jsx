import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { products, categories } from '../data/mockData';

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sort, setSort] = useState('');

  const categoryId = searchParams.get('category') ? parseInt(searchParams.get('category')) : null;
  const search = searchParams.get('search') || '';
  const inStock = searchParams.get('in_stock') === 'true';

  const filtered = useMemo(() => {
    let result = [...products];
    if (categoryId) result = result.filter(p => p.category_id === categoryId);
    if (search) result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    if (inStock) result = result.filter(p => p.stock > 0);
    if (sort === 'price_asc') result.sort((a, b) => a.price - b.price);
    if (sort === 'price_desc') result.sort((a, b) => b.price - a.price);
    if (sort === 'name_asc') result.sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }, [categoryId, search, inStock, sort]);

  function setParam(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  }

  return (
    <div style={styles.container}>
      <div style={styles.layout}>
        {/* Sidebar */}
        <aside style={styles.sidebar}>
          <h3 style={styles.sideTitle}>Категории</h3>
          <ul style={styles.catList}>
            <li>
              <button style={{ ...styles.catBtn, fontWeight: !categoryId ? 700 : 400 }} onClick={() => setParam('category', '')}>
                Все категории
              </button>
            </li>
            {categories.map(cat => (
              <li key={cat.id}>
                <button
                  style={{ ...styles.catBtn, fontWeight: categoryId === cat.id ? 700 : 400, color: categoryId === cat.id ? '#1a1a2e' : '#555' }}
                  onClick={() => setParam('category', cat.id)}
                >
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>

          <h3 style={styles.sideTitle}>Фильтры</h3>
          <label style={styles.checkLabel}>
            <input type="checkbox" checked={inStock} onChange={e => setParam('in_stock', e.target.checked ? 'true' : '')} />
            {' '}Только в наличии
          </label>

          <h3 style={styles.sideTitle}>Сортировка</h3>
          <select style={styles.select} value={sort} onChange={e => setSort(e.target.value)}>
            <option value="">По умолчанию</option>
            <option value="price_asc">Цена ↑</option>
            <option value="price_desc">Цена ↓</option>
            <option value="name_asc">По названию</option>
          </select>
        </aside>

        {/* Products */}
        <main style={styles.main}>
          <div style={styles.topBar}>
            <h2 style={styles.pageTitle}>
              {search ? `Поиск: «${search}»` : categoryId ? categories.find(c => c.id === categoryId)?.name : 'Все товары'}
            </h2>
            <span style={styles.count}>{filtered.length} товаров</span>
          </div>

          {filtered.length === 0 ? (
            <div style={styles.empty}>Товары не найдены</div>
          ) : (
            <div style={styles.grid}>
              {filtered.map(p => (
                <Link key={p.id} to={`/product/${p.slug}`} style={styles.card}>
                  <div style={styles.cardImg}>💡</div>
                  <div style={styles.cardName}>{p.name}</div>
                  <div style={styles.cardPrice}>{p.price} ₽</div>
                  <div style={{ ...styles.cardStock, color: p.stock > 0 ? '#2e7d32' : '#c62828' }}>
                    {p.stock > 0 ? `В наличии: ${p.stock} шт.` : 'Нет в наличии'}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: 1200, margin: '0 auto', padding: '32px 24px' },
  layout: { display: 'flex', gap: 32 },
  sidebar: { width: 220, flexShrink: 0 },
  sideTitle: { fontSize: 15, fontWeight: 700, marginBottom: 10, marginTop: 20, color: '#1a1a2e' },
  catList: { listStyle: 'none', padding: 0, margin: 0 },
  catBtn: { background: 'none', border: 'none', cursor: 'pointer', padding: '5px 0', fontSize: 14, display: 'block', width: '100%', textAlign: 'left' },
  checkLabel: { fontSize: 14, display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' },
  select: { width: '100%', padding: '6px 8px', fontSize: 14, borderRadius: 4, border: '1px solid #ccc' },
  main: { flex: 1 },
  topBar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  pageTitle: { fontSize: 22, fontWeight: 700, color: '#1a1a2e' },
  count: { color: '#888', fontSize: 14 },
  empty: { textAlign: 'center', color: '#888', padding: '60px 0', fontSize: 18 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 20 },
  card: { display: 'block', padding: 16, background: '#fff', border: '1px solid #e0e0e0', borderRadius: 8, textDecoration: 'none' },
  cardImg: { fontSize: 48, textAlign: 'center', marginBottom: 12 },
  cardName: { color: '#222', fontSize: 14, fontWeight: 500, marginBottom: 8 },
  cardPrice: { color: '#1a1a2e', fontSize: 18, fontWeight: 700, marginBottom: 4 },
  cardStock: { fontSize: 12 },
};
