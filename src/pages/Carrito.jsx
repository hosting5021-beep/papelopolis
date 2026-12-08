export default function Carrito({
  carrito,
  guardarCarrito,
  navegar,
}) {
  const total = carrito.reduce(
    (suma, producto) => suma + producto.precio * producto.cantidad,
    0
  );

  function cambiarCantidad(id, cambio) {
    const actualizado = carrito
      .map((producto) =>
        producto.id === id
          ? {
              ...producto,
              cantidad: producto.cantidad + cambio,
            }
          : producto
      )
      .filter((producto) => producto.cantidad > 0);

    guardarCarrito(actualizado);
  }

function comprar() {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío.");
      return;
    }

    navegar("pago");
  }

  return (
    <main className="carrito-pagina">
      <aside className="menu-lateral">
        <button onClick={() => navegar("inicio")}>☰</button>
        <button onClick={() => navegar("perfil")}>📋</button>
        <button onClick={() => navegar("carrito")}>📦</button>
        <button onClick={() => navegar("perfil")}>📍</button>
      </aside>

      <section className="carrito-contenido">
        <h1>Carrito de compras</h1>

        {carrito.length === 0 ? (
          <div className="carrito-vacio">
            <h2>Tu carrito está vacío 🛒</h2>
            <p>¡Encuentra tus productos favoritos!</p>

            <button
              className="boton-principal"
              onClick={() => navegar("inicio")}
            >
              Ver productos
            </button>
          </div>
        ) : (
          <>
            <div className="lista-carrito">
              {carrito.map((producto) => (
                <article className="producto-carrito" key={producto.id}>
                  <img src={producto.imagen} alt={producto.nombre} />

                  <div className="info-carrito">
                    <h3>{producto.nombre}</h3>

                    <p>${producto.precio} MXN por unidad</p>

                    <div className="control-cantidad">
                      <button
                        onClick={() => cambiarCantidad(producto.id, -1)}
                      >
                        −
                      </button>

                      <span>{producto.cantidad}</span>

                      <button
                        onClick={() => cambiarCantidad(producto.id, 1)}
                      >
                        +
                      </button>

                      <button
                        className="boton-eliminar"
                        onClick={() =>
                          guardarCarrito(
                            carrito.filter((p) => p.id !== producto.id)
                          )
                        }
                      >
                         Eliminar
                      </button>
                    </div>
                  </div>

                  <strong>
                    ${producto.precio * producto.cantidad} MXN
                  </strong>
                </article>
              ))}
            </div>

            <div className="resumen-compra">
              <h2>Total de pedido:</h2>
              <p>${total} MXN</p>

              <button className="boton-comprar" onClick={comprar}>
                 Comprar
              </button>
            </div>
          </>
        )}
      </section>
    </main>
  );
}