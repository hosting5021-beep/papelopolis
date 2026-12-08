export default function Perfil({ usuario, navegar, cerrarSesion }) {
  const nombre = usuario?.nombre || "Usuario invitado";
  const correo = usuario?.correo || "No registrado";

  return (
    <main className="perfil-pagina">
      <h1>PERFIL DE USUARIO</h1>

      <div className="perfil-distribucion">
        <section className="perfil-datos">
          <div className="avatar">👤</div>

          <div className="dato-perfil">{nombre}</div>

          <div className="dato-perfil">{correo}</div>

          {!usuario && (
            <button
              className="boton-principal"
              onClick={() => navegar("login")}
            >
              Iniciar sesión
            </button>
          )}
        </section>

        <section className="opciones-perfil">
          <button onClick={() => navegar("pedidos")}>
             Pedidos
          </button>

          <button onClick={() => alert("No tienes envíos registrados.")}>
             Envíos
          </button>

  

  

          <button onClick={() => alert("Contacta con atención al cliente, al numero 56-18-80-19-40 ")}>
             Soporte
          </button>

          <button onClick={cerrarSesion}>
             Cerrar sesión
          </button>
        </section>

 
      </div>
    </main>
  );
}