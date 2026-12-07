import { useState, useEffect } from "react";

export default function Pedidos({ usuario, navegar }) {
  const [pedidos, setPedidos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams();
    if (usuario?.id) params.append("usuario_id", usuario.id);
    if (usuario?.rol === "admin") params.append("es_admin", "1");

    fetch(`https://harmonic-cyan-frog-90.hostingersite.com/papelopolis-api/obtener_pedidos.php?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        setPedidos(data);
        setCargando(false);
      })
      .catch(() => setCargando(false));
  }, [usuario]);

  return (
    <main className="pago-pagina">
      <div className="pago-encabezado">
        <button className="boton-volver" onClick={() => navegar("inicio")}>
          ← Volver a la tienda
        </button>
        <h1> {usuario?.rol === "admin" ? "Todos los Pedidos (Admin)" : "Mis Pedidos"}</h1>
      </div>

      {cargando ? (
        <p style={{ textAlign: "center" }}>Cargando pedidos...</p>
      ) : pedidos.length === 0 ? (
        <div className="carrito-vacio">
          <h2>Aún no tienes pedidos registrados 📋</h2>
          <p>Cuando realices una compra aparecerá aquí con su folio.</p>
          <button className="boton-principal" onClick={() => navegar("inicio")}>
            Ir a comprar
          </button>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          {pedidos.map((pedido) => (
            <article key={pedido.id} className="pago-tarjeta">
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "10px", marginBottom: "10px" }}>
                <div>
                  <strong style={{ fontSize: "18px", color: "#071044" }}>
                    Folio: {pedido.folio || `PAP-${pedido.id}`}
                  </strong>
                  {pedido.cliente && <span style={{ marginLeft: "10px" }}>• Cliente: <strong>{pedido.cliente}</strong></span>}
                  <p style={{ fontSize: "12px", color: "#4a5568", marginTop: "4px" }}>
                    Fecha: {pedido.fecha}
                  </p>
                </div>

                <div style={{ textAlign: "right" }}>
                  <span
                    style={{
                      background: "#20eab4",
                      color: "#071044",
                      padding: "4px 12px",
                      borderRadius: "20px",
                      fontSize: "12px",
                      fontWeight: 800,
                    }}
                  >
                    {pedido.estado || "En preparación"}
                  </span>
                  <p style={{ fontWeight: 800, fontSize: "17px", marginTop: "6px" }}>
                    Total: ${Number(pedido.total).toFixed(2)} MXN
                  </p>
                </div>
              </div>

              <div className="pago-info-caja" style={{ marginBottom: "12px" }}>
                <p><strong>Entrega:</strong> {pedido.entrega}</p>
                <p><strong>Pago:</strong> {pedido.metodo_pago}</p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {pedido.productos?.map((prod, idx) => (
                  <div key={idx} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14px" }}>
                    {prod.imagen && (
                      <img src={prod.imagen} alt={prod.nombre} style={{ width: "40px", height: "40px", borderRadius: "6px", objectFit: "cover" }} />
                    )}
                    <span style={{ flex: 1 }}>{prod.cantidad}x {prod.nombre}</span>
                    <strong>${(prod.cantidad * prod.precio_unitario).toFixed(2)} MXN</strong>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}