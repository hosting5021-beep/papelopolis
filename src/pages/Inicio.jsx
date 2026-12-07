import { useState, useEffect } from "react";

export default function Inicio({ navegar, agregarProducto }) {
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    fetch("https//harmonic-cyan-frog-90.hostingersite.com/papelopolis-api/productos.php")
      .then((res) => res.json())
      .then((data) => setProductos(data))
      .catch(() => console.error("Error cargando productos desde MySQL"));
  }, []);

  const filtrados = productos.filter((producto) =>
    producto.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <>
      <nav className="menu-principal">
        <button onClick={() => navegar("inicio")}>INICIO</button>

        <input
          type="search"
          placeholder=" Buscar productos..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        <button onClick={() => navegar("pedidos")}> PEDIDOS</button>
      </nav>

      <main className="contenido-inicio">
        <div className="categorias">
          <button onClick={() => setBusqueda("")}>Productos</button>
        </div>

        <section className="bienvenida">
          <h1> PAPELÓPOLIS</h1>
          <p>¡Papelería que te salva la vida!</p>
        </section>

        <h2 className="titulo-seccion"> Novedades</h2>

        <section className="rejilla-productos">
          {filtrados.map((producto) => (
            <article className="tarjeta-producto" key={producto.id}>
              <img src={producto.imagen} alt={producto.nombre} />

              <div className="datos-producto">
                <h3>{producto.nombre}</h3>
                <p className="precio">${producto.precio} MXN</p>

                <button
                  className="boton-principal"
                  onClick={() => agregarProducto(producto)}
                >
                  🛒 Agregar al carrito
                </button>
              </div>
            </article>
          ))}

          {filtrados.length === 0 && (
            <p>No encontramos productos con ese nombre.</p>
          )}
        </section>
      </main>

      <footer className="pie-pagina">
        <button onClick={() => alert("Contáctanos al numero 56-18-80-19-40 para recibir ayuda")}>
           Atención al cliente
        </button>

        <button
          onClick={() =>
            window.open(
              "https://www.bing.com/maps/search?mepi=72%7ERetail%7EEmbedded%7EEntity_Vertical_List_Card&ty=17&poicount=18&sei=0&FORM=MPSRPL&q=papeleria+super+oferta+izcally&secq=Super+Ofertas+Papeler%C3%ADa+papeleria+super&sece=ypid.YNAB7C7B4CEAAEAFFA&ppois=19.607524871826172_-99.21829223632812_Super+Papelera+S.A.+de+C.V._YND13710D58295F520%7E19.672149658203125_-99.18193817138672_Super+Ofertas+Papeler%C3%ADa_YNAB7C7B4CEAAEAFFA%7E19.544002532958984_-99.19314575195312_Super+Papelera+Sucursal+Estado+de+M%C3%A9xico_YNC9783349305C39BC%7E&segment=Retail&cp=19.672201%7E-99.181938&lvl=11.5&style=r",
              "_blank",
              "noopener,noreferrer"
            )
          }
        >
           Ubicación
        </button>

        <button onClick={() => navegar("registro")}>
           Registro
        </button>
      </footer>
    </>
  );
}