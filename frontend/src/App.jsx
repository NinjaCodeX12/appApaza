import { useEffect, useState } from "react";
import "./App.css";

const API = "http://10.200.10.7:8080/usuarios.php";
const initForm = {
  id: "",
  nombre: "",
  apePaterno: "",
  apeMaterno: "",
  user: "",
  password: "",
  estado: 1,
};

export default function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [form, setForm] = useState(initForm);

  const cargar = async () => {
    const res = await fetch(API);
    setUsuarios(await res.json());
  };

  useEffect(() => {
    cargar();
  }, []);

  const guardar = async (e) => {
    e.preventDefault();
    const method = form.id ? "PUT" : "POST";
    await fetch(API, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm(initForm);
    cargar();
  };

  const eliminar = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este usuario?")) return;
    await fetch(`${API}?id=${id}`, { method: "DELETE" });
    cargar();
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Gestión de Usuarios</h1>
        <span className="badge-count">{usuarios.length} registrados</span>
      </div>

      <div className="card">
        <h2>{form.id ? "Editar Usuario" : "Registrar Nuevo Usuario"}</h2>
        <form onSubmit={guardar}>
          <div className="form-grid">
            <input
              placeholder="Nombre"
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              required
            />
            <input
              placeholder="Apellido Paterno"
              value={form.apePaterno}
              onChange={(e) => setForm({ ...form, apePaterno: e.target.value })}
              required
            />
            <input
              placeholder="Apellido Materno"
              value={form.apeMaterno}
              onChange={(e) => setForm({ ...form, apeMaterno: e.target.value })}
              required
            />
            <input
              placeholder="Usuario"
              value={form.user}
              onChange={(e) => setForm({ ...form, user: e.target.value })}
              required
            />
            <input
              placeholder="Contraseña"
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
            <select
              value={form.estado}
              onChange={(e) => setForm({ ...form, estado: Number(e.target.value) })}
            >
              <option value={1}>Activo</option>
              <option value={0}>Inactivo</option>
            </select>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {form.id ? "Guardar Cambios" : "Registrar Usuario"}
            </button>
            {form.id && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setForm(initForm)}
              >
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="card">
        <h2>Lista de Usuarios</h2>
        <div className="table-wrapper">
          {usuarios.length === 0 ? (
            <div className="empty">No hay usuarios registrados todavía.</div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre Completo</th>
                  <th>Usuario</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.map((u) => (
                  <tr key={u.id}>
                    <td>#{u.id}</td>
                    <td>{`${u.nombre} ${u.apePaterno} ${u.apeMaterno}`}</td>
                    <td>{u.user}</td>
                    <td>
                      <span className={Number(u.estado) === 1 ? "status-active" : "status-inactive"}>
                        {Number(u.estado) === 1 ? "Activo" : "Inactivo"}
                      </span>
                    </td>
                    <td className="actions-cell">
                      <button className="btn btn-edit" onClick={() => setForm(u)}>
                        Editar
                      </button>
                      <button className="btn btn-delete" onClick={() => eliminar(u.id)}>
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
