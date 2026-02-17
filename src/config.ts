import dotenv from "dotenv";
dotenv.config();

export const config = {
  // Servidor
  port: parseInt(process.env.PORT || "5000", 10),
  host: process.env.HOST || "0.0.0.0",
  nodeEnv: process.env.NODE_ENV || "development",

  // Formulario
  formTitle: process.env.FORM_TITLE || "Contáctanos",
  formSubtitle:
    process.env.FORM_SUBTITLE ||
    "Completa el formulario y nos pondremos en contacto contigo.",
  logoUrl: process.env.LOGO_URL || "/img/logo.svg",
  successMessage:
    process.env.SUCCESS_MESSAGE ||
    "¡Gracias! Tu información ha sido enviada correctamente.",

  // Google Sheets
  googleCredentialsFile:
    process.env.GOOGLE_SHEETS_CREDENTIALS_FILE || "credentials.json",
  googleSheetId: process.env.GOOGLE_SHEET_ID || "",
  googleSheetName: process.env.GOOGLE_SHEET_NAME || "Leads",
} as const;
