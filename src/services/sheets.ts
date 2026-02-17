import { google } from "googleapis";
import { config } from "../config";

let sheetsClient: ReturnType<typeof google.sheets> | null = null;

function getClient() {
  if (!sheetsClient) {
    const auth = new google.auth.GoogleAuth({
      keyFile: config.googleCredentialsFile,
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    sheetsClient = google.sheets({ version: "v4", auth });
  }
  return sheetsClient;
}

export async function appendLead(
  nombre: string,
  telefono: string,
  email: string,
  notas: string
): Promise<boolean> {
  try {
    const client = getClient();
    const timestamp = new Date().toLocaleString("es-ES", {
      dateStyle: "short",
      timeStyle: "medium",
    });

    await client.spreadsheets.values.append({
      spreadsheetId: config.googleSheetId,
      range: `${config.googleSheetName}!A:E`,
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [[timestamp, nombre, telefono, email, notas]],
      },
    });

    return true;
  } catch (error) {
    console.error("Error al escribir en Google Sheets:", error);
    return false;
  }
}
