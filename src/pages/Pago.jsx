import { useState } from "react";

const ZONAS_ENVIO = {
  local: {
    id: "local",
    nombre: "Zona 1: Centro / Local",
    distancia: "0 a 3 km de la tienda",
    tiempo: "30 - 45 min",
    costo: 25,
    color: "#20eab4",
  },
  media: {
    id: "media",
    nombre: "Zona 2: Intermedia",
    distancia: "3 a 7 km de la tienda",
    tiempo: "1 - 2 hrs",
    costo: 45,
    color: "#ffbe4c",
  },
  extendida: {
    id: "extendida",
    nombre: "Zona 3: Extendida",
    distancia: "7 a 12 km de la tienda",
    tiempo: "Mismo día",
    costo: 70,
    color: "#f5b6d4",
  },
};

export default function Pago({ carrito, guardarCarrito, usuario, navegar }) {
  const [tipoEntrega, setTipoEntrega] = useState("tienda"); // "tienda" | "domicilio"
  const [zonaSeleccionada, setZonaSeleccionada] = useState("local");
  const [metodoPago, setMetodoPago] = useState("tarjeta"); // "tarjeta" | "transferencia" | "efectivo"
  const [procesando, setProcesando] = useState(false);
  const [ticket, setTicket] = useState(null);

  const [direccion, setDireccion] = useState({
    calle: "",
    colonia: "",
    cp: "",
    telefono: "",
    referencias: "",
  });

  const [tarjeta, setTarjeta] = useState({
    titular: "",
    numero: "",
    expiracion: "",
    cvv: "",
  });

  const zonaActual = ZONAS_ENVIO[zonaSeleccionada];
  const subtotal = carrito.reduce(
    (suma, prod) => suma + prod.precio * prod.cantidad,
    0
  );
  const costoEnvio = tipoEntrega === "domicilio" ? zonaActual.costo : 0;
  const totalFinal = subtotal + costoEnvio;

  function cambiarDireccion(e) {
    const { name, value } = e.target;
    setDireccion({ ...direccion, [name]: value });

    // Si escribe un CP de 5 dígitos, sugerimos automáticamente una zona
    if (name === "cp" && value.length === 5) {
      const ultimoDigito = Number(value[value.length - 1]);
      if (ultimoDigito <= 3) setZonaSeleccionada("local");
      else if (ultimoDigito <= 6) setZonaSeleccionada("media");
      else setZonaSeleccionada("extendida");
    }
  }

  function cambiarTarjeta(e) {
    setTarjeta({ ...tarjeta, [e.target.name]: e.target.value });
  }

  async function confirmarPedido(e) {
    e.preventDefault();

    if (carrito.length === 0) {
      alert("Tu carrito está vacío.");
      navegar("inicio");
      return;
    }

    if (tipoEntrega === "domicilio") {
      if (
        !direccion.calle.trim() ||
        !direccion.colonia.trim() ||
        !direccion.cp.trim() ||
        !direccion.telefono.trim()
      ) {
        alert("Por favor completa todos los datos de tu dirección de envío.");
        return;
      }
    }

    if (metodoPago === "tarjeta") {
      if (
        !tarjeta.titular.trim() ||
        tarjeta.numero.replace(/\s/g, "").length < 16 ||
        !tarjeta.expiracion.trim() ||
        tarjeta.cvv.length < 3
      ) {
        alert("Verifica los datos de tu tarjeta (16 dígitos, vencimiento y CVV).");
        return;
      }
    }

    setProcesando(true);

    try {
      const respuesta = await fetch(
        "https://harmonic-cyan-frog-90.hostingersite.com/papelopolis-api/procesar_pedido.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            entregaTexto:
  tipoEntrega === "domicilio"
    ? `Envío (${zonaActual.nombre}) a: ${direccion.calle}, Col. ${direccion.colonia}, CP ${direccion.cp}`
    : "Recoger en sucursal Papelópolis",
            usuario_id: usuario?.id || null,
            carrito,
            total: totalFinal,
            tipoEntrega,
            zonaEnvio: tipoEntrega === "domicilio" ? zonaActual.nombre : null,
            costoEnvio,
            metodoPago,
            direccion: tipoEntrega === "domicilio" ? direccion : null,
          }),
        }
      );

      const resultado = await respuesta.json();

      if (resultado.ok) {
        setTicket({
          folio: resultado.folio,
          total: totalFinal,
          entrega:
            tipoEntrega === "domicilio"
              ? `Envío (${zonaActual.nombre}) a: ${direccion.calle}, Col. ${direccion.colonia}, CP ${direccion.cp}`
              : "Recoger en sucursal Papelópolis",
          pago:
            metodoPago === "tarjeta"
              ? `Tarjeta terminación ${tarjeta.numero.slice(-4)}`
              : metodoPago === "transferencia"
              ? "Transferencia SPEI"
              : "Efectivo",
        });
        guardarCarrito([]);
      } else {
        alert(resultado.mensaje || "No se pudo procesar el pedido.");
      }
    } catch {
      alert("No se pudo conectar con XAMPP. Verifica que Apache y MySQL estén encendidos.");
    } finally {
      setProcesando(false);
    }
  }

  if (ticket) {
    return (
      <main className="pago-pagina">
        <section className="ticket-exito">
          <div style={{ fontSize: "54px" }}>✅</div>
          <h1>¡Pedido confirmado!</h1>
          <p>
            Gracias por comprar en <strong>Papelópolis</strong>.
          </p>

          <div className="ticket-detalles">
            <p>
              <strong>Folio de pedido:</strong> {ticket.folio}
            </p>
            <p>
              <strong>Entrega:</strong> {ticket.entrega}
            </p>
            <p>
              <strong>Método de pago:</strong> {ticket.pago}
            </p>
            <p>
              <strong>Total pagado:</strong> ${ticket.total.toFixed(2)} MXN
            </p>
          </div>

          <button className="boton-principal" onClick={() => navegar("inicio")}>
            Volver a la tienda
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="pago-pagina">
      <div className="pago-encabezado">
        <button className="boton-volver" onClick={() => navegar("carrito")}>
          ← Volver al carrito
        </button>
        <h1>Finalizar Compra</h1>
      </div>

      <form className="pago-distribucion" onSubmit={confirmarPedido}>
        <div className="pago-columna-formulario">
          {/* PASO 1: FORMA DE ENTREGA */}
          <section className="pago-tarjeta">
            <h2>1. ¿Cómo quieres recibir tu pedido?</h2>

            <div className="pago-opciones-grid">
              <button
                type="button"
                className={`opcion-card ${tipoEntrega === "tienda" ? "activa" : ""}`}
                onClick={() => setTipoEntrega("tienda")}
              >
                <span></span>
                <strong>Recoger en tienda</strong>
                <small>Gratis • Listo en 2 hrs</small>
              </button>

              <button
                type="button"
                className={`opcion-card ${tipoEntrega === "domicilio" ? "activa" : ""}`}
                onClick={() => setTipoEntrega("domicilio")}
              >
                <span></span>
                <strong>Envío a domicilio</strong>
                <small>Desde $25.00 MXN</small>
              </button>
            </div>

            {tipoEntrega === "tienda" ? (
              <div className="pago-info-caja">
                <p>
                  <strong> Sucursal Principal Papelópolis:</strong>
                </p>
                <p>
                  Av. Principal #123, Centro. Horario: Lunes a Sábado de 9:00 AM a
                  7:00 PM.
                </p>
                <p>
                  <small>Presenta tu folio de pedido en mostrador.</small>
                </p>
              </div>
            ) : (
              <>
                {/* MAPA INTERACTIVO DE ZONAS */}
                <div className="mapa-zonas-contenedor">
                  <p className="mapa-titulo">
                    🗺️ <strong>Selecciona tu zona en el mapa</strong> para calcular el envío:
                  </p>

                  <div className="mapa-layout">
                    <svg
                      viewBox="0 0 320 220"
                      className="mapa-svg"
                      aria-label="Mapa de zonas de envío Papelópolis"
                    >
                      {/* Fondo de cuadrícula / calles */}
                      <rect width="320" height="220" rx="12" fill="#d9eef5" />
                      <path
                        d="M0 55 H320 M0 110 H320 M0 165 H320 M80 0 V220 M160 0 V220 M240 0 V220"
                        stroke="#b4d7e3"
                        strokeWidth="3"
                      />
                      <path
                        d="M20 200 L300 20"
                        stroke="#ffffff"
                        strokeWidth="6"
                        strokeLinecap="round"
                      />

                      {/* Zona 3: Extendida (Anillo exterior) */}
                      <circle
                        cx="160"
                        cy="110"
                        r="98"
                        fill="#f5b6d4"
                        fillOpacity={zonaSeleccionada === "extendida" ? "0.75" : "0.35"}
                        stroke="#071044"
                        strokeWidth={zonaSeleccionada === "extendida" ? "3" : "1.5"}
                        strokeDasharray="5 4"
                        style={{ cursor: "pointer" }}
                        onClick={() => setZonaSeleccionada("extendida")}
                      />

                      {/* Zona 2: Intermedia (Anillo medio) */}
                      <circle
                        cx="160"
                        cy="110"
                        r="66"
                        fill="#ffbe4c"
                        fillOpacity={zonaSeleccionada === "media" ? "0.8" : "0.45"}
                        stroke="#071044"
                        strokeWidth={zonaSeleccionada === "media" ? "3" : "1.5"}
                        style={{ cursor: "pointer" }}
                        onClick={() => setZonaSeleccionada("media")}
                      />

                      {/* Zona 1: Local (Anillo interior) */}
                      <circle
                        cx="160"
                        cy="110"
                        r="36"
                        fill="#20eab4"
                        fillOpacity={zonaSeleccionada === "local" ? "0.9" : "0.55"}
                        stroke="#071044"
                        strokeWidth={zonaSeleccionada === "local" ? "3" : "1.5"}
                        style={{ cursor: "pointer" }}
                        onClick={() => setZonaSeleccionada("local")}
                      />

                      {/* Pin de la tienda en el centro */}
                      <circle cx="160" cy="110" r="12" fill="#071044" />
                      <text x="160" y="114" textAnchor="middle" fontSize="11" fill="white">
                        
                      </text>

                      {/* Etiquetas de precios dentro del mapa */}
                      <text x="160" y="88" textAnchor="middle" fontSize="10" fontWeight="800" fill="#071044" pointerEvents="none">
                        $25
                      </text>
                      <text x="160" y="57" textAnchor="middle" fontSize="10" fontWeight="800" fill="#071044" pointerEvents="none">
                        $45
                      </text>
                      <text x="160" y="26" textAnchor="middle" fontSize="10" fontWeight="800" fill="#071044" pointerEvents="none">
                        $70
                      </text>
                    </svg>

                    {/* Botones de zonas al lado del mapa */}
                    <div className="zonas-lista">
                      {Object.values(ZONAS_ENVIO).map((zona) => (
                        <button
                          key={zona.id}
                          type="button"
                          className={`zona-btn ${
                            zonaSeleccionada === zona.id ? "activa" : ""
                          }`}
                          onClick={() => setZonaSeleccionada(zona.id)}
                        >
                          <span
                            className="zona-punto"
                            style={{ background: zona.color }}
                          />
                          <div className="zona-texto">
                            <strong>{zona.nombre}</strong>
                            <small>
                              {zona.distancia} • {zona.tiempo}
                            </small>
                          </div>
                          <span className="zona-precio">${zona.costo}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Campos de dirección */}
                <div className="pago-campos-grid">
                  <input
                    type="text"
                    name="calle"
                    placeholder="Calle y número exterior / interior *"
                    value={direccion.calle}
                    onChange={cambiarDireccion}
                    required
                  />
                  <input
                    type="text"
                    name="colonia"
                    placeholder="Colonia / Municipio *"
                    value={direccion.colonia}
                    onChange={cambiarDireccion}
                    required
                  />
                  <input
                    type="text"
                    name="cp"
                    placeholder="Código Postal *"
                    maxLength={5}
                    value={direccion.cp}
                    onChange={cambiarDireccion}
                    required
                  />
                  <input
                    type="tel"
                    name="telefono"
                    placeholder="Teléfono de contacto *"
                    value={direccion.telefono}
                    onChange={cambiarDireccion}
                    required
                  />
                  <input
                    type="text"
                    name="referencias"
                    placeholder="Referencias (ej. fachada azul, frente a parque)"
                    value={direccion.referencias}
                    onChange={cambiarDireccion}
                    style={{ gridColumn: "1 / -1" }}
                  />
                </div>
              </>
            )}
          </section>

          {/* PASO 2: MÉTODO DE PAGO */}
          <section className="pago-tarjeta">
            <h2>2. Elige tu forma de pago</h2>

            <div className="pago-opciones-grid tres">
              <button
                type="button"
                className={`opcion-card ${metodoPago === "tarjeta" ? "activa" : ""}`}
                onClick={() => setMetodoPago("tarjeta")}
              >
                <span></span>
                <strong>Tarjeta</strong>
                <small>Crédito o Débito</small>
              </button>

              <button
                type="button"
                className={`opcion-card ${
                  metodoPago === "transferencia" ? "activa" : ""
                }`}
                onClick={() => setMetodoPago("transferencia")}
              >
                <span></span>
                <strong>Transferencia</strong>
                <small>SPEI / Bancaria</small>
              </button>

              <button
                type="button"
                className={`opcion-card ${metodoPago === "efectivo" ? "activa" : ""}`}
                onClick={() => setMetodoPago("efectivo")}
              >
                <span></span>
                <strong>Efectivo</strong>
                <small>{tipoEntrega === "tienda" ? "En caja" : "Contra entrega"}</small>
              </button>
            </div>

            {metodoPago === "tarjeta" && (
              <div className="pago-campos-grid">
                <input
                  type="text"
                  name="titular"
                  placeholder="Nombre del titular de la tarjeta *"
                  value={tarjeta.titular}
                  onChange={cambiarTarjeta}
                  style={{ gridColumn: "1 / -1" }}
                  required
                />
                <input
                  type="text"
                  name="numero"
                  placeholder="Número de tarjeta (16 dígitos) *"
                  maxLength={16}
                  value={tarjeta.numero}
                  onChange={cambiarTarjeta}
                  style={{ gridColumn: "1 / -1" }}
                  required
                />
                <input
                  type="text"
                  name="expiracion"
                  placeholder="MM/AA *"
                  maxLength={5}
                  value={tarjeta.expiracion}
                  onChange={cambiarTarjeta}
                  required
                />
                <input
                  type="password"
                  name="cvv"
                  placeholder="CVV *"
                  maxLength={4}
                  value={tarjeta.cvv}
                  onChange={cambiarTarjeta}
                  required
                />
              </div>
            )}

            {metodoPago === "transferencia" && (
              <div className="pago-info-caja">
                <p>
                  <strong>Datos para transferencia SPEI:</strong>
                </p>
                <p>
                  Banco: <strong>BBVA México</strong>
                </p>
                <p>
                  Beneficiario: <strong>Papelópolis S.A. de C.V.</strong>
                </p>
                <p>
                  CLABE: <strong>0121 8001 5489 2345 67</strong>
                </p>
                <p>
                  <small>
                    Concepto: Tu nombre completo. Tu pedido se prepara al confirmar el
                    depósito.
                  </small>
                </p>
              </div>
            )}

            {metodoPago === "efectivo" && (
              <div className="pago-info-caja">
                <p>
                  <strong>
                    {tipoEntrega === "tienda"
                      ? " Pago en efectivo en sucursal:"
                      : " Pago en efectivo al recibir:"}
                  </strong>
                </p>
                <p>
                  {tipoEntrega === "tienda"
                    ? "Paga directamente en la caja al momento de recoger tus productos."
                    : "Ten listo el monto exacto para entregarlo al repartidor al recibir tu paquete."}
                </p>
              </div>
            )}
          </section>
        </div>

        {/* COLUMNA DERECHA: RESUMEN DEL PEDIDO */}
        <aside className="pago-resumen-lateral">
          <h2>Resumen de compra</h2>

          <div className="pago-lista-mini">
            {carrito.map((item) => (
              <div key={item.id} className="pago-item-mini">
                <span>
                  {item.cantidad}x {item.nombre}
                </span>
                <strong>${(item.precio * item.cantidad).toFixed(2)}</strong>
              </div>
            ))}
          </div>

          <hr />

          <div className="pago-fila-total">
            <span>Subtotal:</span>
            <span>${subtotal.toFixed(2)} MXN</span>
          </div>

          <div className="pago-fila-total">
            <span>
              Envío {tipoEntrega === "domicilio" ? `(${zonaActual.nombre})` : ""}:
            </span>
            <span>
              {costoEnvio === 0 ? "GRATIS" : `$${costoEnvio.toFixed(2)} MXN`}
            </span>
          </div>

          <div className="pago-fila-total grand-total">
            <span>Total a pagar:</span>
            <strong>${totalFinal.toFixed(2)} MXN</strong>
          </div>

          <button
            type="submit"
            className="boton-comprar"
            style={{ width: "100%", marginTop: "15px" }}
            disabled={procesando}
          >
            {procesando ? "Procesando..." : " Confirmar pedido"}
          </button>
        </aside>
      </form>
    </main>
  );
}