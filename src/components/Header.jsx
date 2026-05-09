import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function Header() {
  const { count } = useCart();
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  function handleSearch(e) {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/catalog?search=${encodeURIComponent(search.trim())}`);
      setSearch('');
    }
  }

  return (
    <header style={styles.header}>
      <div style={styles.inner}>
        <Link to="/" style={styles.logo}>ЛюксЛамп</Link>
        <form onSubmit={handleSearch} style={styles.searchForm}>
          <input
            style={styles.searchInput}
            placeholder="Поиск ламп..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <button type="submit" style={styles.searchBtn}>Найти</button>
        </form>
        <nav style={styles.nav}>
          <Link to="/catalog" style={styles.navLink}>Каталог</Link>
          <Link to="/cart" style={styles.cartLink}>
            Корзина {count > 0 && <span style={styles.badge}>{count}</span>}
          </Link>
        </nav>
      </div>
    </header>
  );
}

const styles = {
  header: { background: '#1a1a2e', padding: '0 24px', position: 'sticky', top: 0, zIndex: 100 },
  inner: { maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 24, height: 64 },
  logo: { color: '#f0c040', fontWeight: 700, fontSize: 22, textDecoration: 'none', whiteSpace: 'nowrap' },
  searchForm: { display: 'flex', flex: 1 },
  searchInput: { flex: 1, padding: '8px 12px', border: 'none', borderRadius: '4px 0 0 4px', fontSize: 14 },
  searchBtn: { padding: '8px 16px', background: '#f0c040', border: 'none', borderRadius: '0 4px 4px 0', cursor: 'pointer', fontWeight: 600 },
  nav: { display: 'flex', gap: 20, alignItems: 'center' },
  navLink: { color: '#fff', textDecoration: 'none', fontSize: 15 },
  cartLink: { color: '#f0c040', textDecoration: 'none', fontWeight: 600, fontSize: 15, display: 'flex', alignItems: 'center', gap: 6 },
  badge: { background: '#e53935', color: '#fff', borderRadius: '50%', width: 20, height: 20, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 12 },
};
