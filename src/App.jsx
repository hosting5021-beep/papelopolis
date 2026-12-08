import { useState } from "react";
import "./App.css";

import Login from "./pages/Login";
import Registro from "./pages/Registro";
import Inicio from "./pages/Inicio";
import Perfil from "./pages/Perfil";
import Carrito from "./pages/Carrito";
import Pago from "./pages/Pago";
import Pedidos from "./pages/Pedidos";
import Inventario from "./pages/Inventario";

export default function App() {
  const [pagina, setPagina] = useState("inicio");
  const [usuario, setUsuario] = useState(
    JSON.parse(localStorage.getItem("papelopolis_usuario")) || null
  );

  const [carrito, setCarrito] = useState(
    JSON.parse(localStorage.getItem("papelopolis_carrito")) || []
  );

  const esAdmin = usuario?.rol === "admin";

  function navegar(destino) {
    // Bloquea el acceso al inventario si no es administrador
    if (destino === "inventario" && !esAdmin) {
      alert("Acceso denegado: solo el administrador puede ver el inventario.");
      setPagina("inicio");
      return;
    }
    setPagina(destino);
    window.scrollTo(0, 0);
  }

  function guardarCarrito(nuevoCarrito) {
    setCarrito(nuevoCarrito);
    localStorage.setItem(
      "papelopolis_carrito",
      JSON.stringify(nuevoCarrito)
    );
  }

  function agregarProducto(producto) {
    const existe = carrito.find((p) => p.id === producto.id);

    if (existe) {
      guardarCarrito(
        carrito.map((p) =>
          p.id === producto.id
            ? { ...p, cantidad: p.cantidad + 1 }
            : p
        )
      );
    } else {
      guardarCarrito([...carrito, { ...producto, cantidad: 1 }]);
    }

    alert("¡Producto agregado al carrito! 🛒");
  }

  function iniciarSesion(datos) {
    setUsuario(datos);
    localStorage.setItem("papelopolis_usuario", JSON.stringify(datos));
    // Si es admin, lo mandamos directo al inventario; si es cliente, al inicio
    navegar(datos.rol === "admin" ? "inventario" : "inicio");
  }

  function cerrarSesion() {
    setUsuario(null);
    localStorage.removeItem("papelopolis_usuario");
    navegar("login");
  }

  return (
    <>
      {pagina !== "login" && pagina !== "registro" && (
        <header className="barra-superior">
          <button className="marca" onClick={() => navegar("inicio")}>
             Papelópolis
          </button>

          <button className="logo-mini" onClick={() => navegar("inicio")}>
             PAPELÓPOLIS
          </button>

          <div className="acciones-header">
            <button onClick={() => navegar("perfil")}>
               {usuario ? usuario.nombre : "Cuenta"}
            </button>

            <button onClick={() => navegar("carrito")}>🛒
               <span className="contador">{carrito.reduce(
                (total, p) => total + p.cantidad, 0
              )}</span>
            </button>

            {/* Solo se muestra si el usuario inició sesión como Admin */}
            {esAdmin && (
              <button onClick={() => navegar("inventario")}>
                 Inventario
              </button>
            )}
          </div>
        </header>
      )}

      {pagina === "login" && (
        <Login
          navegar={navegar}
          iniciarSesion={iniciarSesion}
        />
      )}

      {pagina === "registro" && (
        <Registro navegar={navegar} />
      )}

      {pagina === "inicio" && (
        <Inicio
          navegar={navegar}
          agregarProducto={agregarProducto}
        />
      )}

      {pagina === "perfil" && (
        <Perfil
          usuario={usuario}
          navegar={navegar}
          cerrarSesion={cerrarSesion}
        />
      )}

      {pagina === "carrito" && (
        <Carrito
          carrito={carrito}
          guardarCarrito={guardarCarrito}
          navegar={navegar}
        />
      )}

      {pagina === "pago" && (
        <Pago
          carrito={carrito}
          guardarCarrito={guardarCarrito}
          usuario={usuario}
          navegar={navegar}
        />
      )}

      {pagina === "pedidos" && (
      <Pedidos 
      usuario={usuario} 
      navegar={navegar}
       />
      )}

      {pagina === "inventario" && esAdmin && <Inventario />}
    </>
  );
}