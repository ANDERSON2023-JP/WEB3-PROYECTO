const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");

const app = express();

const PDFDocument = require("pdfkit");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


app.use(cors());
app.use(express.json());

let db;

function fuerzaPassword(password){        //contrasenia buena

  let puntos = 0;

  if(password.length >= 8) puntos++;
  if(/[A-Z]/.test(password)) puntos++;
  if(/[a-z]/.test(password)) puntos++;
  if(/\d/.test(password)) puntos++;
  if(/[^A-Za-z0-9]/.test(password)) puntos++;

  if(puntos <= 2) return "Débil";
  if(puntos <= 4) return "Intermedia";

  return "Fuerte";
}


async function conectar() {
  db = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "proypw3"
  });

  console.log("Conectado a MySQL");
}

app.get("/students", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM estudiantes"
    );

    res.json(rows);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});


app.put("/students/:id", async (req, res) => {          //PARA MODIFICAR TODA MI TABLA
  try {
    const { id } = req.params;

    const {
      nombre,
      nota1,
      nota2,
      nota3,
      nota4,
      nota5,
      nota6,
      nota7,
      nota8,
      nota9,
      nota10
    } = req.body;

    const [resultado] = await db.query(
      `UPDATE estudiantes
       SET nombre = ?,
           nota1 = ?,
           nota2 = ?,
           nota3 = ?,
           nota4 = ?,
           nota5 = ?,
           nota6 = ?,
           nota7 = ?,
           nota8 = ?,
           nota9 = ?,
           nota10 = ?
       WHERE id = ?`,
      [
        nombre,
        nota1,
        nota2,
        nota3,
        nota4,
        nota5,
        nota6,
        nota7,
        nota8,
        nota9,
        nota10,
        id
      ]
    );

    res.json({
      mensaje: "Estudiante actualizado",
      resultado
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

app.put("/students/:id/estado", async (req, res) => {                   //REPROBADO Y APROBADO
  try {
    const { id } = req.params;
    const { estado } = req.body;

    await db.query(
      "UPDATE estudiantes SET estado = ? WHERE id = ?",
      [estado, id]
    );

    res.json({
      mensaje: "Estado actualizado"
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

app.post("/reporte", async (req, res) => {              //agregar y soltar
  try {
    const { estudiante_id, nombre, accion } = req.body;

    await db.query(
      `INSERT INTO reporte_estudiantes
       (estudiante_id, nombre, accion)
       VALUES (?, ?, ?)`,
      [estudiante_id, nombre, accion]
    );

    res.json({
      mensaje: "Registro guardado"
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

app.post("/students", async (req, res) => {
  try {
    const {
      nombre,
      nota1,
      nota2,
      nota3,
      nota4,
      nota5,
      nota6,
      nota7,
      nota8,
      nota9,
      nota10
    } = req.body;

    const [resultado] = await db.query(
      `INSERT INTO estudiantes
      (nombre, nota1, nota2, nota3, nota4, nota5,
       nota6, nota7, nota8, nota9, nota10)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        nombre,
        nota1,
        nota2,
        nota3,
        nota4,
        nota5,
        nota6,
        nota7,
        nota8,
        nota9,
        nota10
      ]
    );

    res.json({
      id: resultado.insertId,
      mensaje: "Estudiante creado"
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

app.get("/reporte", async (req, res) => {           //VER TABLA REGISTROS
  try {
    const [rows] = await db.query(
      "SELECT * FROM reporte_estudiantes ORDER BY fecha DESC"
    );

    res.json(rows);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

app.delete("/students/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await db.query(
      "DELETE FROM estudiantes WHERE id = ?",
      [id]
    );

    res.json({
      mensaje: "Estudiante eliminado"
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});


//--------------------------------------------PDF-----------------------------------

app.get("/pdf/estudiantes", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM estudiantes"
    );

    const doc = new PDFDocument();

    res.setHeader(
      "Content-Type",
      "application/pdf"
    );

    res.setHeader(
      "Content-Disposition",
      "attachment; filename=estudiantes.pdf"
    );

    doc.pipe(res);

    doc.fontSize(18).text("Reporte de Estudiantes");
    doc.moveDown();

    rows.forEach(est => {
      doc.text(
        `ID: ${est.id} | Nombre: ${est.nombre} | Estado: ${est.estado}`
      );
    });

    doc.end();

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

app.get("/pdf/reportes", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM reporte_estudiantes"
    );

    const doc = new PDFDocument();

    res.setHeader(
      "Content-Type",
      "application/pdf"
    );

    res.setHeader(
      "Content-Disposition",
      "attachment; filename=reportes.pdf"
    );

    doc.pipe(res);

    doc.fontSize(18).text("Reporte de Decisiones");
    doc.moveDown();

    rows.forEach(r => {
      doc.text(
        `ID Reporte: ${r.id} | ID Estudiante: ${r.estudiante_id} | Nombre: ${r.nombre} | Acción: ${r.accion} | Fecha: ${r.fecha}`
      );
    });

    doc.end();

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

app.post("/register", async (req,res)=>{

  try{

    const {usuario,password} = req.body;

    const fuerza = fuerzaPassword(password);

    const hash = await bcrypt.hash(password,10);

    await db.query(
      `
      INSERT INTO usuarios
      (usuario,password)
      VALUES (?,?)
      `,
      [usuario,hash]
    );

    res.json({
      mensaje:"Usuario creado",
      fuerza
    });

  }catch(error){

    res.status(500).json({
      error:error.message
    });

  }

});


app.post("/login", async (req, res) => {

  try {

    // AQUÍ se declara captchaToken
    const {
      usuario,
      password,
      captchaToken
    } = req.body;

    // Verificar Turnstile
    const respuestaCaptcha = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams({
          secret: "0x4AAAAAADezSpAMIboX4_vs81-X0O1x7QA",
          response: captchaToken
        })
      }
    );

    const resultadoCaptcha =
      await respuestaCaptcha.json();

    if (!resultadoCaptcha.success) {

      return res.status(400).json({
        mensaje: "CAPTCHA inválido"
      });

    }

    // Buscar usuario
    const [rows] = await db.query(
      `
      SELECT *
      FROM usuarios
      WHERE usuario = ?
      `,
      [usuario]
    );

    if (rows.length === 0) {

      return res.status(401).json({
        mensaje: "Usuario no existe"
      });

    }

    const user = rows[0];

    // Comparar contraseña
    const valido = await bcrypt.compare(
      password,
      user.password
    );

    if (!valido) {

      return res.status(401).json({
        mensaje: "Contraseña incorrecta"
      });

    }

    // Crear token
    const token = jwt.sign(
      {
        id: user.id,
        rol: user.rol
      },
      "PW3SECRETO",
      {
        expiresIn: "8h"
      }
    );

    // Registrar ingreso
    await db.query(
      `
      INSERT INTO log_accesos
      (
        usuario_id,
        ip,
        evento,
        browser
      )
      VALUES
      (?,?,?,?)
      `,
      [
        user.id,
        req.ip,
        "INGRESO",
        req.headers["user-agent"]
      ]
    );

    res.json({
      token,
      usuario: user.usuario,
      rol: user.rol
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }

});


app.post("/logout", async(req,res)=>{           //delogearse

  try{

    const {usuario_id} = req.body;

    await db.query(
      `
      INSERT INTO log_accesos
      (
        usuario_id,
        ip,
        evento,
        browser
      )
      VALUES
      (?,?,?,?)
      `,
      [
        usuario_id,
        req.ip,
        "SALIDA",
        req.headers["user-agent"]
      ]
    );

    res.json({
      mensaje:"Logout registrado"
    });

  }catch(error){

    res.status(500).json({
      error:error.message
    });

  }

});





app.get("/logs", async (req,res)=>{         //MOSTRAR REGISTROS

  const [rows] = await db.query(`
    SELECT
      l.id,
      u.usuario,
      l.ip,
      l.evento,
      l.browser,
      l.fecha_hora
    FROM log_accesos l
    JOIN usuarios u
      ON l.usuario_id = u.id
    ORDER BY l.fecha_hora DESC
  `);

  res.json(rows);
});

conectar();

app.listen(3001, () => {
  console.log("Servidor en puerto 3001");
});