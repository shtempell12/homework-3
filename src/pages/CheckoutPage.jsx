import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '', comment: '' });
  const [errors, setErrors] = useState({});

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Введите ФИО';
    if (!form.email.trim() || !form.email.includes('@')) e.email = 'Введите корректный email';
    if (!form.phone.trim()) e.phone = 'Введите телефон';
    if (!form.address.trim()) e.address = 'Введите адрес доставки';
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    const orderNumber = `ORD-2026-${String(Math.floor(Math.random() * 99999) + 1).padStart(5, '0')}`;
    clearCart();
    navigate('/confirmation', { state: { orderNumber, customer: form.name } });
  }

  function field(key, label, type = 'text', placeholder = '') {
    return (
      <div style={styles.field}>
        <label style={styles.label}>{label}</label>
        <input
          type={type}
          style={{ ...styles.input, borderColor: errors[key] ? '#c62828' : '#ccc' }}
          placeholder={placeholder}
          value={form[key]}
          onChange={e => { setForm(f => ({ ...f, [key]: e.target.value })); setErrors(er => ({ ...er, [key]: '' })); }}
        />
        {errors[key] && <div style={styles.error}>{errors[key]}</div>}
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Оформление заказа</h1>
      <div style={styles.layout}>
        <form style={styles.form} onSubmit={handleSubmit}>
          <h2 style={styles.sectionTitle}>Контактные данные</h2>
          {field('name', 'ФИО *', 'text', 'Иванов Иван Иванович')}
          {field('email', 'Email *', 'email', 'ivan@example.com')}
          {field('phone', 'Телефон *', 'tel', '+7 900 000-00-00')}

          <h2 style={styles.sectionTitle}>Доставка</h2>
          {field('address', 'Адрес доставки *', 'text', 'г. Москва, ул. Ленина 1, кв. 5')}

          <div style={styles.field}>
            <label style={styles.label}>Комментарий к заказу</label>
            <textarea
              style={styles.textarea}
              placeholder="Позвоните перед доставкой..."
              value={form.comment}
              onChange={e => setForm(f => ({ ...f, comment: e.target.value }))}
            />
          </div>

          <button type="submit" style={styles.submitBtn}>Подтвердить заказ</button>
        </form>

        <div style={styles.summary}>
          <h3 style={styles.summaryTitle}>Ваш заказ</h3>
          {items.map(item => (
            <div key={item.id} style={styles.summaryItem}>
              <span style={styles.summaryName}>{item.name} × {item.quantity}</span>
              <span>{(item.price * item.quantity).toFixed(0)} ₽</span>
            </div>
          ))}
          <div style={styles.totalRow}>
            <span>Итого:</span>
            <span style={styles.totalAmount}>{total.toFixed(0)} ₽</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: 1200, margin: '0 auto', padding: '32px 24px' },
  title: { fontSize: 28, fontWeight: 700, color: '#1a1a2e', marginBottom: 32 },
  layout: { display: 'flex', gap: 32, alignItems: 'flex-start' },
  form: { flex: 1 },
  sectionTitle: { fontSize: 18, fontWeight: 700, color: '#1a1a2e', marginBottom: 16, marginTop: 24, borderBottom: '1px solid #e0e0e0', paddingBottom: 8 },
  field: { marginBottom: 16 },
  label: { display: 'block', fontSize: 14, fontWeight: 500, color: '#555', marginBottom: 6 },
  input: { width: '100%', padding: '10px 12px', border: '1px solid #ccc', borderRadius: 6, fontSize: 14, boxSizing: 'border-box' },
  textarea: { width: '100%', padding: '10px 12px', border: '1px solid #ccc', borderRadius: 6, fontSize: 14, boxSizing: 'border-box', height: 80, resize: 'vertical' },
  error: { color: '#c62828', fontSize: 12, marginTop: 4 },
  submitBtn: { width: '100%', padding: '14px', background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: 6, fontWeight: 700, fontSize: 16, cursor: 'pointer', marginTop: 16 },
  summary: { width: 280, background: '#f9f9f9', border: '1px solid #e0e0e0', borderRadius: 8, padding: 20, flexShrink: 0 },
  summaryTitle: { fontSize: 18, fontWeight: 700, marginBottom: 16, color: '#1a1a2e' },
  summaryItem: { display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#555', marginBottom: 8 },
  summaryName: { flex: 1, marginRight: 8 },
  totalRow: { display: 'flex', justifyContent: 'space-between', fontWeight: 600, fontSize: 16, borderTop: '1px solid #e0e0e0', paddingTop: 12, marginTop: 8 },
  totalAmount: { color: '#1a1a2e', fontSize: 20, fontWeight: 700 },
};
