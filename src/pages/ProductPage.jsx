import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProductBySlug, getCategoryById } from '../data/mockData';
import { useCart } from '../context/CartContext';

export default function ProductPage() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div style={styles.notFound}>
        <h2>Товар не найден</h2>
        <Link to="/catalog">← Вернуться в каталог</Link>
      </div>
    );
  }

  const category = getCategoryById(product.category_id);

  function handleAdd() {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  function handleBuy() {
    addToCart(product, qty);
    navigate('/cart');
  }

  return (
    <div style={styles.container}>
      <div style={styles.breadcrumb}>
        <Link to="/" style={styles.breadLink}>Главная</Link> /
        <Link to="/catalog" style={styles.breadLink}> Каталог</Link> /
        {category && <Link to={`/catalog?category=${category.id}`} style={styles.breadLink}> {category.name}</Link>} /
        <span style={styles.breadCurrent}> {product.name}</span>
      </div>

      <div style={styles.layout}>
        <div style={styles.imageBox}>
          <div style={styles.image}>💡</div>
        </div>

        <div style={styles.info}>
          <h1 style={styles.name}>{product.name}</h1>
          {category && <div style={styles.category}>Категория: {category.name}</div>}
          <div style={styles.price}>{product.price} ₽</div>
          <div style={{ ...styles.stock, color: product.stock > 0 ? '#2e7d32' : '#c62828' }}>
            {product.stock > 0 ? `В наличии: ${product.stock} шт.` : 'Нет в наличии'}
          </div>

          {product.description && <p style={styles.desc}>{product.description}</p>}

          {product.stock > 0 && (
            <div style={styles.actions}>
              <div style={styles.qtyRow}>
                <button style={styles.qtyBtn} onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                <span style={styles.qtyVal}>{qty}</span>
                <button style={styles.qtyBtn} onClick={() => setQty(q => Math.min(product.stock, q + 1))}>+</button>
              </div>
              <button style={styles.addBtn} onClick={handleAdd}>
                {added ? '✓ Добавлено!' : 'В корзину'}
              </button>
              <button style={styles.buyBtn} onClick={handleBuy}>Купить сейчас</button>
            </div>
          )}
        </div>
      </div>

      {product.attributes.length > 0 && (
        <div style={styles.attrsSection}>
          <h2 style={styles.attrsTitle}>Характеристики</h2>
          <table style={styles.table}>
            <tbody>
              {product.attributes.map((attr, i) => (
                <tr key={i} style={{ background: i % 2 === 0 ? '#f9f9f9' : '#fff' }}>
                  <td style={styles.tdKey}>{attr.key}</td>
                  <td style={styles.tdVal}>{attr.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { maxWidth: 1200, margin: '0 auto', padding: '32px 24px' },
  notFound: { textAlign: 'center', padding: '80px 24px' },
  breadcrumb: { fontSize: 14, color: '#888', marginBottom: 24 },
  breadLink: { color: '#1a1a2e', textDecoration: 'none' },
  breadCurrent: { color: '#888' },
  layout: { display: 'flex', gap: 48, marginBottom: 48 },
  imageBox: { width: 360, flexShrink: 0 },
  image: { fontSize: 120, textAlign: 'center', background: '#f5f5f5', borderRadius: 12, padding: '40px 0' },
  info: { flex: 1 },
  name: { fontSize: 26, fontWeight: 700, color: '#1a1a2e', marginBottom: 8 },
  category: { color: '#888', fontSize: 14, marginBottom: 16 },
  price: { fontSize: 32, fontWeight: 700, color: '#1a1a2e', marginBottom: 8 },
  stock: { fontSize: 14, fontWeight: 500, marginBottom: 16 },
  desc: { color: '#555', fontSize: 15, lineHeight: 1.6, marginBottom: 24 },
  actions: { display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 320 },
  qtyRow: { display: 'flex', alignItems: 'center', gap: 12 },
  qtyBtn: { width: 36, height: 36, fontSize: 20, border: '1px solid #ccc', borderRadius: 4, cursor: 'pointer', background: '#fff' },
  qtyVal: { fontSize: 18, fontWeight: 600, minWidth: 30, textAlign: 'center' },
  addBtn: { padding: '12px 24px', background: '#f0c040', border: 'none', borderRadius: 6, fontWeight: 700, fontSize: 15, cursor: 'pointer' },
  buyBtn: { padding: '12px 24px', background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: 6, fontWeight: 700, fontSize: 15, cursor: 'pointer' },
  attrsSection: { borderTop: '1px solid #e0e0e0', paddingTop: 32 },
  attrsTitle: { fontSize: 20, fontWeight: 700, marginBottom: 16, color: '#1a1a2e' },
  table: { width: '100%', borderCollapse: 'collapse', maxWidth: 600 },
  tdKey: { padding: '10px 16px', color: '#555', fontSize: 14, width: '40%' },
  tdVal: { padding: '10px 16px', color: '#222', fontSize: 14, fontWeight: 500 },
};
