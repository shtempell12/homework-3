import { Link } from 'react-router-dom';
import { categories, products } from '../data/mockData';

const popular = products.slice(0, 6);

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroInner}>
          <h1 style={styles.heroTitle}>ЛюксЛамп — свет для вашего дома</h1>
          <p style={styles.heroSub}>Широкий выбор светодиодных и классических ламп с доставкой по всей России</p>
          <Link to="/catalog" style={styles.heroBtn}>Перейти в каталог</Link>
        </div>
      </section>

      <div style={styles.container}>
        {/* Categories */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Категории</h2>
          <div style={styles.catGrid}>
            {categories.map(cat => (
              <Link key={cat.id} to={`/catalog?category=${cat.id}`} style={styles.catCard}>
                <div style={styles.catIcon}>💡</div>
                <span style={styles.catName}>{cat.name}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Popular products */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Популярные товары</h2>
          <div style={styles.productGrid}>
            {popular.map(p => (
              <Link key={p.id} to={`/product/${p.slug}`} style={styles.productCard}>
                <div style={styles.productImg}>💡</div>
                <div style={styles.productName}>{p.name}</div>
                <div style={styles.productPrice}>{p.price} ₽</div>
                <div style={styles.productStock}>В наличии: {p.stock} шт.</div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

const styles = {
  hero: { background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)', padding: '80px 24px' },
  heroInner: { maxWidth: 700, margin: '0 auto', textAlign: 'center' },
  heroTitle: { color: '#f0c040', fontSize: 36, fontWeight: 700, marginBottom: 16 },
  heroSub: { color: '#ccc', fontSize: 18, marginBottom: 32 },
  heroBtn: { display: 'inline-block', background: '#f0c040', color: '#1a1a2e', padding: '14px 32px', borderRadius: 6, fontWeight: 700, fontSize: 16, textDecoration: 'none' },
  container: { maxWidth: 1200, margin: '0 auto', padding: '0 24px' },
  section: { padding: '48px 0' },
  sectionTitle: { fontSize: 26, fontWeight: 700, marginBottom: 24, color: '#1a1a2e' },
  catGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 16 },
  catCard: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '20px 12px', background: '#f9f9f9', border: '1px solid #e0e0e0', borderRadius: 8, textDecoration: 'none', transition: 'box-shadow 0.2s' },
  catIcon: { fontSize: 32 },
  catName: { color: '#333', fontSize: 14, textAlign: 'center', fontWeight: 500 },
  productGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 20 },
  productCard: { display: 'block', padding: 16, background: '#fff', border: '1px solid #e0e0e0', borderRadius: 8, textDecoration: 'none' },
  productImg: { fontSize: 48, textAlign: 'center', marginBottom: 12 },
  productName: { color: '#222', fontSize: 14, fontWeight: 500, marginBottom: 8 },
  productPrice: { color: '#1a1a2e', fontSize: 18, fontWeight: 700, marginBottom: 4 },
  productStock: { color: '#888', fontSize: 12 },
};
