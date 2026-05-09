import { useLocation, Link } from 'react-router-dom';

export default function ConfirmationPage() {
  const { state } = useLocation();

  if (!state?.orderNumber) {
    return (
      <div style={styles.container}>
        <h2>Заказ не найден</h2>
        <Link to="/">На главную</Link>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.icon}>✅</div>
        <h1 style={styles.title}>Заказ оформлен!</h1>
        <p style={styles.sub}>Спасибо, {state.customer}! Ваш заказ принят в обработку.</p>
        <div style={styles.orderBox}>
          <div style={styles.orderLabel}>Номер заказа</div>
          <div style={styles.orderNumber}>{state.orderNumber}</div>
        </div>
        <p style={styles.info}>
          Мы отправим подтверждение на вашу электронную почту. Менеджер свяжется с вами в течение 30 минут.
        </p>
        <div style={styles.actions}>
          <Link to="/catalog" style={styles.btnPrimary}>Продолжить покупки</Link>
          <Link to="/" style={styles.btnSecondary}>На главную</Link>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: 600, margin: '60px auto', padding: '0 24px' },
  card: { background: '#fff', border: '1px solid #e0e0e0', borderRadius: 12, padding: '48px 40px', textAlign: 'center' },
  icon: { fontSize: 64, marginBottom: 16 },
  title: { fontSize: 28, fontWeight: 700, color: '#1a1a2e', marginBottom: 8 },
  sub: { color: '#555', fontSize: 16, marginBottom: 32 },
  orderBox: { background: '#f5f5f5', borderRadius: 8, padding: '16px 24px', marginBottom: 24, display: 'inline-block' },
  orderLabel: { color: '#888', fontSize: 13, marginBottom: 4 },
  orderNumber: { color: '#1a1a2e', fontSize: 24, fontWeight: 700, letterSpacing: 1 },
  info: { color: '#888', fontSize: 14, lineHeight: 1.6, marginBottom: 32 },
  actions: { display: 'flex', gap: 12, justifyContent: 'center' },
  btnPrimary: { display: 'inline-block', background: '#f0c040', color: '#1a1a2e', padding: '12px 24px', borderRadius: 6, fontWeight: 700, textDecoration: 'none' },
  btnSecondary: { display: 'inline-block', background: '#f5f5f5', color: '#1a1a2e', padding: '12px 24px', borderRadius: 6, fontWeight: 600, textDecoration: 'none' },
};
