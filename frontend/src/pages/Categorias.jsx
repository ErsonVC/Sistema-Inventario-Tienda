import { useEffect, useState } from 'react';
import api from '../api/axios';

function Categorias() {
  const [categorias, setCategorias] = useState([]);
  const [nombre, setNombre] = useState('');
  const [editando, setEditando] = useState(null); // guarda la categoría a editar

  // Cargar categorías al entrar a la página
  useEffect(() => {
    cargar();
  }, []);

  const cargar = async () => {
    const res = await api.get('/categorias');
    setCategorias(res.data);
  };

  const guardar = async () => {
    if (!nombre.trim()) return;

    if (editando) {
      await api.put(`/categorias/${editando.id}`, { nombre });
      setEditando(null);
    } else {
      await api.post('/categorias', { nombre });
    }

    setNombre('');
    cargar();
  };

  const editar = (categoria) => {
    setEditando(categoria);
    setNombre(categoria.nombre);
  };

  const eliminar = async (id) => {
    await api.delete(`/categorias/${id}`);
    cargar();
  };

  return (
    <div style={styles.container}>
      <h2>Categorías</h2>

      {/* Formulario */}
      <div style={styles.form}>
        <input
          style={styles.input}
          placeholder="Nombre de categoría"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <button style={styles.btnGuardar} onClick={guardar}>
          {editando ? 'Actualizar' : 'Agregar'}
        </button>
        {editando && (
          <button style={styles.btnCancelar} onClick={() => { setEditando(null); setNombre(''); }}>
            Cancelar
          </button>
        )}
      </div>

      {/* Tabla */}
      <table style={styles.tabla}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {categorias.map((cat) => (
            <tr key={cat.id}>
              <td>{cat.id}</td>
              <td>{cat.nombre}</td>
              <td>
                <button style={styles.btnEditar} onClick={() => editar(cat)}>Editar</button>
                <button style={styles.btnEliminar} onClick={() => eliminar(cat.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  container: { padding: '2rem' },
  form: { display: 'flex', gap: '1rem', marginBottom: '1.5rem' },
  input: { padding: '0.5rem', borderRadius: '6px', border: '1px solid #ccc', width: '250px' },
  tabla: { width: '100%', borderCollapse: 'collapse' },
  btnGuardar: { padding: '0.5rem 1rem', background: '#4CAF50', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' },
  btnCancelar: { padding: '0.5rem 1rem', background: '#888', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' },
  btnEditar: { padding: '0.4rem 0.8rem', background: '#2196F3', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', marginRight: '0.5rem' },
  btnEliminar: { padding: '0.4rem 0.8rem', background: '#f44336', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' },
};

export default Categorias;