import { Router, Request, Response } from "express";
import { config } from "./config";
import { appendLead } from "./services/sheets";

export const router = Router();

// Página principal con el formulario
router.get("/", (_req: Request, res: Response) => {
  res.render("index", {
    formTitle: config.formTitle,
    formSubtitle: config.formSubtitle,
    logoUrl: config.logoUrl,
    successMessage: config.successMessage,
  });
});

// Endpoint para recibir el formulario
router.post("/submit", async (req: Request, res: Response) => {
  const { nombre, telefono, email, notas } = req.body || {};

  const trimmed = {
    nombre: (nombre || "").trim(),
    telefono: (telefono || "").trim(),
    email: (email || "").trim(),
    notas: (notas || "").trim(),
  };

  // Validación
  const errors: string[] = [];
  if (!trimmed.nombre) errors.push("El nombre es obligatorio.");
  if (!trimmed.telefono) errors.push("El teléfono es obligatorio.");
  if (!trimmed.email) errors.push("El correo electrónico es obligatorio.");

  if (errors.length > 0) {
    res.status(400).json({ ok: false, errors });
    return;
  }

  const success = await appendLead(
    trimmed.nombre,
    trimmed.telefono,
    trimmed.email,
    trimmed.notas
  );

  if (success) {
    res.json({ ok: true, message: config.successMessage });
  } else {
    res
      .status(500)
      .json({
        ok: false,
        errors: ["Error al guardar los datos. Inténtalo de nuevo."],
      });
  }
});
