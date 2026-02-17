import express from "express";
import path from "path";
import { config } from "./config";
import { router } from "./routes";

const app = express();

// Parseo de JSON
app.use(express.json());

// Archivos estáticos
app.use(express.static(path.join(__dirname, "..", "public")));

// Motor de templates EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "..", "views"));

// Rutas
app.use(router);

app.listen(config.port, config.host, () => {
  console.log(`Servidor corriendo en http://${config.host}:${config.port}`);
});

export default app;
