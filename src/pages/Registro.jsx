export default function Registro({ navegar }) {
  async function registrar(e) {
    e.preventDefault();

    const nombre = e.target.nombre.value.trim();
    const correo = e.target.correo.value.trim();
    const contrasena = e.target.contrasena.value;
    const confirmar = e.target.confirmar.value;

    if (contrasena !== confirmar) {
      alert("Las contraseñas no coinciden.");
      return;
    }

    if (contrasena.length < 6) {
      alert("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    try {
      const respuesta = await fetch("https://harmonic-cyan-frog-90.hostingersite.com/papelopolis-api/registro.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, correo, contrasena }),
      });

      const resultado = await respuesta.json();
      alert(resultado.mensaje);

      if (resultado.ok) {
        navegar("login");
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

      <form className="formulario-auth" onSubmit={registrar}>
        <h1>REGISTRO</h1>

        <input type="text" name="nombre" placeholder="INGRESA TU NOMBRE" required />
        <input type="email" name="correo" placeholder="INGRESA TU CORREO ELECTRÓNICO" required />
        <input type="password" name="contrasena" placeholder="INGRESA TU CONTRASEÑA" minLength={6} required />
        <input type="password" name="confirmar" placeholder="CONFIRMA TU CONTRASEÑA" minLength={6} required />

        <button type="submit" className="boton-principal">
          REGISTRARME
        </button>

        <button type="button" className="enlace-auth" onClick={() => navegar("login")}>
          ¿YA TIENES CUENTA?
        </button>

        <div className="logo-grande">
          <span>🏙️</span>
          <h2>PAPELÓPOLIS</h2>
          <p>Papelería Creativa en Línea</p>
        </div>
      </form>
    </main>
  );
}