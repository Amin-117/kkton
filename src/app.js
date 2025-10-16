import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import { connectDB } from "./config/database.js";
import { routes } from "./src/routes/index.js"; // si tenés un archivo que agrupe las rutas

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5500", // o la URL de tu frontend
    credentials: true,
  })
);
app.use(morgan("dev"));

// Rutas principales
app.use("/api", routes);

// Iniciar servidor y conectar a MongoDB
app.listen(PORT, async () => {
  await connectDB();
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});
