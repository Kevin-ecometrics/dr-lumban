const express = require("express");
const mysql2 = require("mysql2/promise");
const cors = require("cors");
const nodemailer = require("nodemailer");
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Configuración de base de datos
const dbConfig = {
  host: "localhost",
  user: "drlumban_admin",
  password: "uuk-t}sL5udF",
  database: "drlumban_db",
};

// Helper para consultas
const dbquery = async (query, params = []) => {
  const connection = await mysql2.createConnection(dbConfig);
  const [results] = await connection.execute(query, params);
  await connection.end();
  return results;
};

// Verificar conexión a MySQL
async function testDatabaseConnection() {
  try {
    const connection = await mysql2.createConnection(dbConfig);
    await connection.ping();
    console.log(
      "\x1b[32m%s\x1b[0m",
      "✅ Conexión a MySQL establecida correctamente"
    );
    await connection.end();
  } catch (error) {
    console.error("\x1b[31m%s\x1b[0m", "❌ Error al conectar con MySQL:");
    console.error(error.message);
  }
}

// 📬 Ruta para recibir formulario de contacto
app.post("/api/contact", async (req, res) => {
  try {
    const {
      nombre,
      email,
      telefono,
      especialidad,
      conocePadecimiento,
      mensaje,
    } = req.body;

    if (!nombre || !email || !especialidad || !mensaje) {
      return res.status(400).json({
        message: "Por favor, completa todos los campos obligatorios.",
      });
    }

    // 🧾 Guardar datos en la base
    const query = `
      INSERT INTO contactos (nombre, email, telefono, especialidad, conoce_padecimiento, mensaje, fecha_envio)
      VALUES (?, ?, ?, ?, ?, ?, NOW())
    `;
    await dbquery(query, [
      nombre,
      email,
      telefono || null,
      especialidad,
      conocePadecimiento || null,
      mensaje,
    ]);

    // 💌 Configurar transporter (SMTP)
    const transporter = nodemailer.createTransport({
      host: "drlumban.com",
      port: 465,
      secure: true,
      auth: {
        user: "contacto@drlumban.com",
        pass: "dr_lumban#2025",
      },
    });

    // 📄 Plantilla HTML del correo
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
        <h2 style="color: #004aad;">Nuevo mensaje de contacto</h2>
        <p><strong>Nombre:</strong> ${nombre}</p>
        <p><strong>Correo:</strong> ${email}</p>
        <p><strong>Teléfono:</strong> ${telefono || "No proporcionado"}</p>
        <p><strong>Especialidad:</strong> ${especialidad}</p>
        <p><strong>Conoce su padecimiento:</strong> ${
          conocePadecimiento || "No especificado"
        }</p>
        <hr style="margin: 20px 0;">
        <p><strong>Mensaje:</strong></p>
        <p style="background:#f9f9f9; padding:10px; border-radius:6px;">${mensaje}</p>
        <hr style="margin: 20px 0;">
        <p style="font-size: 12px; color: #888;">Este mensaje fue enviado desde el formulario de contacto de drlumban.com</p>
      </div>
    `;

    // 📬 Enviar correo
    await transporter.sendMail({
      from: `"Formulario Web DR Lumban" <contacto@drlumban.com>`,
      to: email,
      cc: "contacto@drlumban.com",
      subject: `Nuevo contacto de ${nombre}`,
      html: htmlContent,
    });

    console.log(
      "\x1b[36m%s\x1b[0m",
      `📧 Correo enviado correctamente a contacto@drlumban.com`
    );

    res
      .status(200)
      .json({ message: "Mensaje recibido y enviado correctamente." });
  } catch (error) {
    console.error(
      "\x1b[31m%s\x1b[0m",
      "❌ Error al procesar el contacto:",
      error
    );
    res.status(500).json({
      message: "Error al enviar el mensaje. Intenta nuevamente más tarde.",
    });
  }
});

// 🚀 Iniciar servidor
app.listen(PORT, async () => {
  console.log(
    "\x1b[36m%s\x1b[0m",
    `🚀 Servidor iniciado en http://localhost:${PORT}`
  );
  console.log("⏳ Verificando conexión a la base de datos...\n");
  await testDatabaseConnection();
});
