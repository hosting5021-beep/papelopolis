import express from "express";
import mysql from "mysql2/promise";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import fs from "fs";
import { execSync } from "child_process";

if (!fs.existsSync("dist")) {
  console.log("Compilando frontend con Vite...");
  execSync("npx vite build", { stdio: "inherit" });
}

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

// Conexión a MySQL usando variables de entorno
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || "papelopolis_db",
  waitForConnections: true,
  connectionLimit: 10,
});

// --- PRODUCTOS ---
// Obtener todos los productos
app.get("/api/productos", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM productos ORDER BY id ASC");
    res.json(rows);
  } catch (error) {
    console.error("Error GET /api/productos:", error);
    res.status(500).json({ error: "Error al obtener productos" });
  }
});

// Crear producto (Inventario)
app.post("/api/productos", async (req, res) => {
  const { nombre, categoria, precio, stock, imagen, oferta = "" } = req.body;
  try {
    const [result] = await pool.query(
      "INSERT INTO productos (nombre, categoria, precio, stock, imagen, oferta) VALUES (?, ?, ?, ?, ?, ?)",
      [nombre, categoria, precio, stock, imagen || null, oferta]
    );
    res.status(201).json({ ok: true, id: result.insertId });
  } catch (error) {
    console.error("Error POST /api/productos:", error);
    res.status(500).json({ ok: false, mensaje: "Error al crear producto" });
  }
});

// Editar producto (Inventario)
app.put("/api/productos/:id", async (req, res) => {
  const { id } = req.params;
  const { nombre, categoria, precio, stock, imagen, oferta = "" } = req.body;
  try {
    await pool.query(
      "UPDATE productos SET nombre = ?, categoria = ?, precio = ?, stock = ?, imagen = ?, oferta = ? WHERE id = ?",
      [nombre, categoria, precio, stock, imagen || null, oferta, id]
    );
    res.json({ ok: true });
  } catch (error) {
    console.error("Error PUT /api/productos/:id:", error);
    res.status(500).json({ ok: false, mensaje: "Error al actualizar producto" });
  }
});

// Eliminar producto (Inventario)
app.delete("/api/productos/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM productos WHERE id = ?", [id]);
    res.json({ ok: true });
  } catch (error) {
    console.error("Error DELETE /api/productos/:id:", error);
    res.status(500).json({ ok: false, mensaje: "Error al eliminar producto" });
  }
});

// --- USUARIOS (LOGIN Y REGISTRO) ---
app.post("/api/login", async (req, res) => {
  const { correo, contrasena } = req.body;
  try {
    const [rows] = await pool.query(
      "SELECT id, nombre, correo, rol FROM usuarios WHERE correo = ? AND contrasena = ?",
      [correo, contrasena]
    );
    if (rows.length > 0) {
      res.json({ ok: true, usuario: rows[0] });
    } else {
      res.json({ ok: false, mensaje: "Correo o contraseña incorrectos." });
    }
  } catch (error) {
    console.error("Error POST /api/login:", error);
    res.status(500).json({ ok: false, mensaje: "Error en el servidor" });
  }
});

app.post("/api/registro", async (req, res) => {
  const { nombre, correo, contrasena } = req.body;
  try {
    const [existe] = await pool.query(
      "SELECT id FROM usuarios WHERE correo = ?",
      [correo]
    );
    if (existe.length > 0) {
      return res.json({ ok: false, mensaje: "Ese correo ya está registrado." });
    }

    const [result] = await pool.query(
      "INSERT INTO usuarios (nombre, correo, contrasena, rol) VALUES (?, ?, ?, 'cliente')",
      [nombre, correo, contrasena]
    );
    res.json({
      ok: true,
      mensaje: "Registro exitoso",
      usuario: { id: result.insertId, nombre, correo, rol: "cliente" },
    });
  } catch (error) {
    console.error("Error POST /api/registro:", error);
    res.status(500).json({ ok: false, mensaje: "Error al registrar usuario" });
  }
});

// --- PEDIDOS ---
app.get("/api/pedidos", async (req, res) => {
  const { usuario_id, es_admin } = req.query;
  try {
    if (es_admin === "1") {
      const [rows] = await pool.query("SELECT * FROM pedidos ORDER BY fecha DESC");
      return res.json(rows);
    }
    if (usuario_id) {
      const [rows] = await pool.query(
        "SELECT * FROM pedidos WHERE usuario_id = ? ORDER BY fecha DESC",
        [usuario_id]
      );
      return res.json(rows);
    }
    res.json([]);
  } catch (error) {
    console.error("Error GET /api/pedidos:", error);
    res.status(500).json({ error: "Error al obtener pedidos" });
  }
});

// --- FRONTEND (VITE DIST) ---
app.use(express.static(path.join(__dirname, "dist")));

app.use((req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
