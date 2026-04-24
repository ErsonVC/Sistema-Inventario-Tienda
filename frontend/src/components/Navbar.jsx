import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../api/axios';

function Navbar() {
  const [bajoStock, setBajoStock] = useState([]);
  const [mostrarAlertas, setMostrarAlertas] = useState(false);

  // Carga inicial para que la campana muestre el número al entrar a la app
  useEffect(() => {
    cargarAlertas();
  }, []);

  const cargarAlertas = async () => {
    try {
      const res = await api.get('/productos/bajo-stock');
      setBajoStock(res.data);
    } catch (error) {
      console.error("Error cargando alertas:", error);
    }
  };

  const toggleAlertas = async () => {
    // Solo recarga datos al abrir para ahorrar peticiones al backend
    if (!mostrarAlertas) {
      await cargarAlertas();
    }
    setMostrarAlertas(!mostrarAlertas);
  };

  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>🛒 Tienda</h2>

      <div style={styles.links}>
        <Link to="/categorias" style={styles.link}>Categorías</Link>
        <Link to="/productos" style={styles.link}>Productos</Link>

        {/* Campana de notificaciones */}
        <div style={styles.bell} onClick={toggleAlertas}>
          🔔
          {bajoStock.length > 0 && (
            <span style={styles.badge}>{bajoStock.length}</span>
          )}

          {/* Dropdown de alertas */}
          {mostrarAlertas && (
            <div style={styles.dropdown}>
              <strong style={{ display: 'block', marginBottom: '0.5rem' }}>⚠️ Stock bajo</strong>
              {bajoStock.length === 0 ? (
                <p style={styles.ok}>Todo en orden ✅</p>
              ) : (
                bajoStock.map((p) => (
                  <div key={p.id} style={styles.item}>
                    <span>{p.nombre}</span>
                    <span style={styles.stock}>
                      {p.stockActual} / {p.stockMinimo} {p.tipoVenta === 'GRANEL' ? 'kg' : 'und'}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

// Los estilos se mantienen igual (son excelentes para un Dashboard operativo)
const styles = {
  nav: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '1rem 2rem', background: '#1e1e2e', color: 'white', position: 'relative'
  },
  logo: { margin: 0 },
  links: { display: 'flex', gap: '1.5rem', alignItems: 'center' },
  link: { color: 'white', textDecoration: 'none', fontWeight: 'bold' },
  bell: { position: 'relative', cursor: 'pointer', fontSize: '1.3rem' },
  badge: {
    position: 'absolute', top: '-8px', right: '-8px', background: 'red',
    color: 'white', borderRadius: '50%', fontSize: '0.7rem',
    padding: '2px 6px', fontWeight: 'bold'
  },
  dropdown: {
    position: 'absolute', top: '2.5rem', right: 0, background: 'white',
    color: 'black', borderRadius: '8px', padding: '1rem',
    minWidth: '280px', boxShadow: '0 4px 15px rgba(0,0,0,0.3)', zIndex: 999
  },
  item: {
    display: 'flex', justifyContent: 'space-between', gap: '10px',
    padding: '0.5rem 0', borderBottom: '1px solid #eee', fontSize: '0.9rem'
  },
  stock: { color: '#d32f2f', fontWeight: 'bold' },
  ok: { color: '#2e7d32', fontSize: '0.9rem', textAlign: 'center' },
};

export default Navbar;