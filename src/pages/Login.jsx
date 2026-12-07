export default function Login({ navegar, iniciarSesion }) {
  async function enviarFormulario(e) {
    e.preventDefault();

    const correo = e.target.correo.value.trim();
    const contrasena = e.target.contrasena.value;

    if (!correo || !contrasena) {
      alert("Completa todos los campos.");
      return;
    }

    try {
      const respuesta = await fetch("https://harmonic-cyan-frog-90.hostingersite.com/papelopolis-api/login.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo, contrasena }),
      });

      const resultado = await respuesta.json();

      if (resultado.ok) {
        iniciarSesion(resultado.usuario);
      } else {
        alert(resultado.mensaje);
      }
    } catch {
      alert("No se pudo conectar con XAMPP. Verifica que Apache esté encendido.");
    }
  }

  return (
    <main className="pantalla-auth">
      <div className="figura figura-naranja" />
      <div className="figura figura-verde" />
      <div className="figura figura-azul" />
      <div className="figura figura-oscura" />

      <form className="formulario-auth" onSubmit={enviarFormulario}>
        <h1>INICIO DE SESIÓN</h1>

        <input type="email" name="correo" placeholder="INGRESA TU CORREO ELECTRÓNICO" required />
        <input type="password" name="contrasena" placeholder="INGRESA TU CONTRASEÑA" required />

        <button type="submit" className="boton-principal">
          INGRESAR
        </button>



        <button type="button" className="enlace-auth" onClick={() => navegar("registro")}>
          ¿NO TIENES CUENTA?
        </button>

        <div className="logo-grande">
          <span></span>
          <h2>PAPELÓPOLIS</h2>
          <p>Papelería Creativa en Línea</p>
        </div>
      </form>
    </main>
  );
}