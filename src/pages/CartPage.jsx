import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, total } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div style={styles.empty}>
        <div style={styles.emptyIcon}>🛒</div>
        <h2 style={styles.emptyTitle}>Корзина пуста</h2>
        <p style={styles.emptySub}>Добавьте товары из каталога</p>
        <Link to="/catalog" style={styles.goBtn}>Перейти в каталог</Link>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Корзина</h1>
      <div style={styles.layout}>
        <div style={styles.itemsList}>
          {items.map(item => (
            <div key={item.id} style={styles.item}>
              <div style={styles.itemImg}>💡</div>
              <div style={styles.itemInfo}>
                <Link to={`/product/${item.slug}`} style={styles.itemName}>{item.name}</Link>
                <div style={styles.itemPrice}>{item.price} ₽ / шт.</div>
              </div>
              <div style={styles.itemQty}>
                <button style={styles.qtyBtn} onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                <span style={styles.qtyVal}>{item.quantity}</span>
                <button style={styles.qtyBtn} onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
              </div>
              <div style={styles.itemSubtotal}>{(item.price * item.quantity).toFixed(0)} ₽</div>
              <button style={styles.removeBtn} onClick={() => removeFromCart(item.id)}>✕</button>
            </div>
          ))}
        </div>

        <div style={styles.summary}>
          <h3 style={styles.summaryTitle}>Итого</h3>
          <div style={styles.summaryRows}>
            {items.map(item => (
              <div key={item.id} style={styles.summaryRow}>
                <span style={styles.summaryName}>{item.name} × {item.quantity}</span>
                <span>{(item.price * item.quantity).toFixed(0)} ₽</span>
              </div>
            ))}
          </div>
          <div style={styles.totalRow}>
            <span>Итого:</span>
            <span style={styles.totalAmount}>{total.toFixed(0)} ₽</span>
          </div>
          <button style={styles.checkoutBtn} onClick={() => navigate('/checkout')}>
            Оформить заказ
          </button>
          <Link to="/catalog" style={styles.continueLink}>← Продолжить покупки</Link>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: 1200, margin: '0 auto', padding: '32px 24px' },
  title: { fontSize: 28, fontWeight: 700, color: '#1a1a2e', marginBottom: 24 },
  layout: { display: 'flex', gap: 32, alignItems: 'flex-start' },
  itemsList: { flex: 1, display: 'flex', flexDirection: 'column', gap: 16 },
  item: { display: 'flex', alignItems: 'center', gap: 16, padding: 16, background: '#fff', border: '1px solid #e0e0e0', borderRadius: 8 },
  itemImg: { fontSize: 40, flexShrink: 0 },
  itemInfo: { flex: 1 },
  itemName: { color: '#1a1a2e', fontWeight: 500, fontSize: 15, textDecoration: 'none', display: 'block', marginBottom: 4 },
  itemPrice: { color: '#888', fontSize: 13 },
  itemQty: { display: 'flex', alignItems: 'center', gap: 8 },
  qtyBtn: { width: 32, height: 32, fontSize: 18, border: '1px solid #ccc', borderRadius: 4, cursor: 'pointer', background: '#fff' },
  qtyVal: { minWidth: 28, textAlign: 'center', fontSize: 16, fontWeight: 600 },
  itemSubtotal: { fontWeight: 700, fontSize: 16, minWidth: 80, textAlign: 'right' },
  removeBtn: { background: 'none', border: 'none', color: '#999', cursor: 'pointer', fontSize: 16, padding: 4 },
  summary: { width: 280, background: '#f9f9f9', border: '1px solid #e0e0e0', borderRadius: 8, padding: 20, flexShrink: 0 },
  summaryTitle: { fontSize: 18, fontWeight: 700, marginBottom: 16, color: '#1a1a2e' },
  summaryRows: { borderBottom: '1px solid #e0e0e0', paddingBottom: 12, marginBottom: 12 },
  summaryRow: { display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#555', marginBottom: 6 },
  summaryName: { flex: 1, marginRight: 8 },
  totalRow: { display: 'flex', justifyContent: 'space-between', fontWeight: 600, fontSize: 16, marginBottom: 20 },
  totalAmount: { color: '#1a1a2e', fontSize: 20, fontWeight: 700 },
  checkoutBtn: { width: '100%', padding: '14px', background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: 6, fontWeight: 700, fontSize: 15, cursor: 'pointer', marginBottom: 12 },
  continueLink: { display: 'block', textAlign: 'center', color: '#1a1a2e', fontSize: 14, textDecoration: 'none' },
  empty: { textAlign: 'center', padding: '80px 24px' },
  emptyIcon: { fontSize: 64, marginBottom: 16 },
  emptyTitle: { fontSize: 24, fontWeight: 700, color: '#1a1a2e', marginBottom: 8 },
  emptySub: { color: '#888', marginBottom: 24 },
  goBtn: { display: 'inline-block', background: '#f0c040', color: '#1a1a2e', padding: '12px 28px', borderRadius: 6, fontWeight: 700, textDecoration: 'none' },
};
