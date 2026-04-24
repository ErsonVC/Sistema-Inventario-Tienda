import { useEffect, useState } from 'react';
import api from '../api/axios';

function Productos() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [editando, setEditando] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [categoriaFiltro, setCategoriaFiltro] = useState('');
  const [pagina, setPagina] = useState(0);
  const [totalPaginas, setTotalPaginas] = useState(0);
  const TAMANIO = 5;

  const [form, setForm] = useState({
    nombre: '', precio: '', tipoVenta: 'UNIDAD',
    stockActual: '', stockMinimo: '', categoriaId: ''
  });

  useEffect(() => {
    cargarCategorias();
  }, []);

  // Resetea a página 0 cuando cambia búsqueda o filtro
  useEffect(() => {
    setPagina(0);
  }, [busqueda, categoriaFiltro]);

  // Busca cuando cambia página, búsqueda o filtro
  useEffect(() => {
    buscar();
  }, [pagina, busqueda, categoriaFiltro]);

  const cargarCategorias = async () => {
    const res = await api.get('/categorias');
    setCategorias(res.data);
  };

  const buscar = async () => {
    const params = { pagina, tamanio: TAMANIO };
    if (busqueda) params.nombre = busqueda;
    if (categoriaFiltro) params.categoriaId = categoriaFiltro;
    const res = await api.get('/productos/buscar', { params });
    setProductos(res.data.content);
    setTotalPaginas(res.data.totalPages);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const limpiarForm = () => {
    setForm({ nombre: '', precio: '', tipoVenta: 'UNIDAD', stockActual: '', stockMinimo: '', categoriaId: '' });
    setEditando(null);
  };

  const guardar = async () => {
    if (!form.nombre || !form.precio || !form.categoriaId) return;
    const payload = {
      nombre: form.nombre,
      precio: parseFloat(form.precio),
      tipoVenta: form.tipoVenta,
      stockActual: parseFloat(form.stockActual),
      stockMinimo: parseFloat(form.stockMinimo),
      categoriaId: parseInt(form.categoriaId),
    };
    if (editando) {
      await api.put(`/productos/${editando.id}`, payload);
    } else {
      await api.post('/productos', payload);
    }
    limpiarForm();
    buscar();
  };

  const editar = (p) => {
    setEditando(p);
    setForm({
      nombre: p.nombre, precio: p.precio, tipoVenta: p.tipoVenta,
      stockActual: p.stockActual, stockMinimo: p.stockMinimo,
      categoriaId: p.categoria.id,
    });
  };

  const eliminar = async (id) => {
    await api.delete(`/productos/${id}`);
    buscar();
  };

  const unidad = (p) => p.tipoVenta === 'GRANEL' ? 'kg' : 'und';

  return (
    <div style={styles.container}>
      <h2>Productos</h2>

      {/* Formulario */}
      <div style={styles.form}>
        <input style={styles.input} name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} />
        <input style={styles.input} name="precio" placeholder="Precio" type="number" value={form.precio} onChange={handleChange} />
        <select style={styles.input} name="tipoVenta" value={form.tipoVenta} onChange={handleChange}>
          <option value="UNIDAD">Unidad</option>
          <option value="GRANEL">Granel</option>
        </select>
        <input style={styles.input} name="stockActual" placeholder="Stock actual" type="number" value={form.stockActual} onChange={handleChange} />
        <input style={styles.input} name="stockMinimo" placeholder="Stock mínimo" type="number" value={form.stockMinimo} onChange={handleChange} />
        <select style={styles.input} name="categoriaId" value={form.categoriaId} onChange={handleChange}>
          <option value="">-- Categoría --</option>
          {categorias.map((c) => (
            <option key={c.id} value={c.id}>{c.nombre}</option>
          ))}
        </select>
        <button style={styles.btnGuardar} onClick={guardar}>
          {editando ? 'Actualizar' : 'Agregar'}
        </button>
        {editando && (
          <button style={styles.btnCancelar} onClick={limpiarForm}>Cancelar</button>
        )}
      </div>

      {/* Buscador y Filtro */}
      <div style={styles.filtros}>
        <input
          style={styles.input}
          placeholder="🔍 Buscar por nombre..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
        <select
          style={styles.input}
          value={categoriaFiltro}
          onChange={(e) => setCategoriaFiltro(e.target.value)}
        >
          <option value="">-- Todas las categorías --</option>
          {categorias.map((c) => (
            <option key={c.id} value={c.id}>{c.nombre}</option>
          ))}
        </select>
        <button style={styles.btnCancelar} onClick={() => { setBusqueda(''); setCategoriaFiltro(''); }}>
          Limpiar filtros
        </button>
      </div>

      {/* Tabla */}
      <table style={styles.tabla}>
        <thead>
          <tr>
            <th>Nombre</th><th>Precio</th><th>Tipo</th>
            <th>Stock Actual</th><th>Stock Mínimo</th>
            <th>Categoría</th><th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((p) => (
            <tr key={p.id} style={p.stockActual < p.stockMinimo ? styles.filaAlerta : {}}>
              <td>{p.nombre}</td>
              <td>S/ {p.precio}</td>
              <td>{p.tipoVenta}</td>
              <td>{p.stockActual} {unidad(p)}</td>
              <td>{p.stockMinimo} {unidad(p)}</td>
              <td>{p.categoria.nombre}</td>
              <td>
                <button style={styles.btnEditar} onClick={() => editar(p)}>Editar</button>
                <button style={styles.btnEliminar} onClick={() => eliminar(p.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Paginación */}
      <div style={styles.paginacion}>
        <button
          style={styles.btnPagina}
          onClick={() => setPagina(p => p - 1)}
          disabled={pagina === 0}>
          ← Anterior
        </button>
        <span>Página {pagina + 1} de {totalPaginas}</span>
        <button
          style={styles.btnPagina}
          onClick={() => setPagina(p => p + 1)}
          disabled={pagina >= totalPaginas - 1}>
          Siguiente →
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: '2rem' },
  form: { display: 'flex', flexWrap: 'wrap', gap: '0.8rem', marginBottom: '1rem' },
  filtros: { display: 'flex', gap: '0.8rem', marginBottom: '1.5rem', alignItems: 'center' },
  input: { padding: '0.5rem', borderRadius: '6px', border: '1px solid #ccc' },
  tabla: { width: '100%', borderCollapse: 'collapse' },
  filaAlerta: { backgroundColor: '#ff000033' },
  paginacion: { display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '1rem' },
  btnPagina:   { padding: '0.5rem 1rem', borderRadius: '6px', border: '1px solid #ccc', cursor: 'pointer' },
  btnGuardar:  { padding: '0.5rem 1rem', background: '#4CAF50', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' },
  btnCancelar: { padding: '0.5rem 1rem', background: '#888', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' },
  btnEditar:   { padding: '0.4rem 0.8rem', background: '#2196F3', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', marginRight: '0.5rem' },
  btnEliminar: { padding: '0.4rem 0.8rem', background: '#f44336', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' },
};

export default Productos;