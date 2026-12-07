import { useState, useEffect } from "react";

const API_URL = "https://harmonic-cyan-frog-90.hostingersite.com/papelopolis-api/productos.php";

export default function Inventario() {
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [editando, setEditando] = useState(null);

  const [formulario, setFormulario] = useState({
    nombre: "",
    categoria: "",
    precio: "",
    stock: "",
    imagen: "",
  });

  async function cargarProductos() {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setProductos(data);
    } catch {
      alert("Error al cargar productos desde MySQL.");
    }
  }

  useEffect(() => {
    cargarProductos();
  }, []);

  function cambiarCampo(e) {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value,
    });
  }

  function abrirNuevo() {
    setEditando(null);
    setFormulario({ nombre: "", categoria: "", precio: "", stock: "", imagen: "" });
    setMostrarFormulario(true);
  }

  function abrirEdicion(producto) {
    setEditando(producto.id);
    setFormulario({
      nombre: producto.nombre,
      categoria: producto.categoria,
      precio: String(producto.precio),
      stock: String(producto.stock),
      imagen: producto.imagen || "",
    });
    setMostrarFormulario(true);
  }

  async function guardarProducto(e) {
    e.preventDefault();

    const datosProducto = {
      id: editando,
      nombre: formulario.nombre.trim(),
      categoria: formulario.categoria.trim(),
      precio: Number(formulario.precio),
      stock: Number(formulario.stock),
      imagen: formulario.imagen.trim(),
    };

    if (
      !datosProducto.nombre ||
      !datosProducto.categoria ||
      datosProducto.precio < 0 ||
      formulario.precio === "" ||
      !Number.isInteger(datosProducto.stock) ||
      datosProducto.stock < 0 ||
      formulario.stock === ""
    ) {
      alert("Revisa los datos del producto.");
      return;
    }

    await fetch(API_URL, {
      method: editando !== null ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datosProducto),
    });

    setMostrarFormulario(false);
    cargarProductos();
  }

  async function eliminarProducto(id) {
    if (confirm("¿Quieres eliminar este producto del inventario?")) {
      await fetch(`${API_URL}?id=${id}`, { method: "DELETE" });
      cargarProductos();
    }
  }

  const filtrados = productos.filter((p) =>
    `${p.nombre} ${p.categoria}`.toLowerCase().includes(busqueda.toLowerCase())
  );

  const unidades = productos.reduce((suma, p) => suma + p.stock, 0);
  const valor = productos.reduce((suma, p) => suma + p.precio * p.stock, 0);

  return (
    <main className="inventario">
      <header className="inventario-encabezado">
        <div>
          <h1> Inventario Papelópolis</h1>
          <p>Administra los productos de tu papelería.</p>
        </div>

        <button className="inventario-agregar" onClick={abrirNuevo}>
          + Agregar producto
        </button>
      </header>

      <section className="inventario-resumen">
        <article>
          <span>Productos registrados</span>
          <strong>{productos.length}</strong>
        </article>

        <article>
          <span>Unidades disponibles</span>
          <strong>{unidades}</strong>
        </article>

        <article>
          <span>Valor del inventario</span>
          <strong>
            {valor.toLocaleString("es-MX", {
              style: "currency",
              currency: "MXN",
            })}
          </strong>
        </article>
      </section>

      <input
        className="inventario-busqueda"
        type="search"
        placeholder=" Buscar por nombre..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      {mostrarFormulario && (
        <form className="inventario-formulario" onSubmit={guardarProducto}>
          <h2>{editando !== null ? "Editar producto" : "Nuevo producto"}</h2>

          <label>
            Nombre del producto
            <input name="nombre" value={formulario.nombre} onChange={cambiarCampo} required />
          </label>

          <label>
            Categoría
            <input name="categoria" value={formulario.categoria} onChange={cambiarCampo} placeholder="Ej. Cuadernos" required />
          </label>

          <label>
            Precio en pesos
            <input name="precio" type="number" min="0" step="0.01" value={formulario.precio} onChange={cambiarCampo} required />
          </label>

          <label>
            Existencias
            <input name="stock" type="number" min="0" step="1" value={formulario.stock} onChange={cambiarCampo} required />
          </label>

          <label>
            Ruta de la imagen
            <input name="imagen" value={formulario.imagen} onChange={cambiarCampo} placeholder="/imagenes/producto.jpg" />
          </label>

          <div className="inventario-botones-form">
            <button type="submit" className="inventario-agregar">
              Guardar producto
            </button>
            <button type="button" className="inventario-cancelar" onClick={() => setMostrarFormulario(false)}>
              Cancelar
            </button>
          </div>
        </form>
      )}

      <div className="inventario-tabla-contenedor">
        <table className="inventario-tabla">
          <thead>
            <tr>
              <th>Imagen</th>
              <th>Producto</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {filtrados.map((producto) => (
              <tr key={producto.id}>
                <td>
                  {producto.imagen ? (
                    <img className="inventario-imagen" src={producto.imagen} alt={producto.nombre} />
                  ) : (
                    <span></span>
                  )}
                </td>
                <td>{producto.nombre}</td>
                <td>{producto.categoria}</td>
                <td>${producto.precio.toFixed(2)} MXN</td>
                <td>
                  <span
                    className={
                      producto.stock === 0
                        ? "stock-agotado"
                        : producto.stock <= 5
                        ? "stock-bajo"
                        : "stock-disponible"
                    }
                  >
                    {producto.stock}
                  </span>
                </td>
                <td>
                  <div className="inventario-acciones">
                    <button onClick={() => abrirEdicion(producto)}>✏️</button>
                    <button onClick={() => eliminarProducto(producto.id)}>❌</button>
                  </div>
                </td>
              </tr>
            ))}

            {filtrados.length === 0 && (
              <tr>
                <td colSpan="6">No se encontraron productos.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}