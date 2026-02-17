# Rating Leads Form

Formulario de captura de leads con estilo visual de [ratingsky.com](https://www.ratingsky.com), integrado con Google Sheets. Hecho en **TypeScript + Express**. Desplegable con Docker.

## Estructura del proyecto

```
rating-leads-form/
├── src/
│   ├── index.ts             # Entry point (Express server)
│   ├── config.ts            # Configuración desde variables de entorno
│   ├── routes.ts            # Rutas (GET / y POST /submit)
│   └── services/
│       └── sheets.ts        # Servicio desacoplado de Google Sheets
├── public/
│   ├── css/style.css        # Estilos del formulario
│   ├── js/main.js           # Lógica del formulario (validación + fetch)
│   └── img/logo.svg         # Logo (reemplazar con el tuyo)
├── views/
│   └── index.ejs            # Template EJS del formulario
├── .env.example             # Plantilla de configuración
├── package.json
├── tsconfig.json
├── Dockerfile               # Build multi-stage con Node 20
├── docker-compose.yml
└── README.md
```

## Configuración rápida

### 1. Google Sheets

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un proyecto (o usa uno existente)
3. Habilita la **Google Sheets API** y **Google Drive API**
4. Crea una **cuenta de servicio** y descarga el archivo `credentials.json`
5. Crea un Google Sheet y compártelo con el email de la cuenta de servicio (con permisos de editor)
6. Asegúrate de que el Sheet tenga una hoja llamada `Leads` (o el nombre que configures)
7. Añade los encabezados en la primera fila: `Fecha | Nombre | Teléfono | Email | Notas`

### 2. Variables de entorno

Copia el archivo de ejemplo y edítalo:

```bash
cp .env.example .env
```

Configura al menos:
- `GOOGLE_SHEET_ID` — el ID del spreadsheet (está en la URL: `https://docs.google.com/spreadsheets/d/{ID}/edit`)
- `GOOGLE_SHEETS_CREDENTIALS_FILE` — ruta al archivo de credenciales (default: `credentials.json`)

### 3. Personalización

Puedes cambiar todo el formulario mediante variables de entorno:

| Variable | Descripción | Default |
|----------|-------------|---------|
| `FORM_TITLE` | Título del formulario | Contáctanos |
| `FORM_SUBTITLE` | Subtítulo descriptivo | Completa el formulario... |
| `LOGO_URL` | URL del logo | /img/logo.svg |
| `SUCCESS_MESSAGE` | Mensaje tras enviar | ¡Gracias! Tu información... |
| `PORT` | Puerto del servidor | 5000 |

## Despliegue

### Con Docker Compose (recomendado)

```bash
# Coloca credentials.json en la raíz del proyecto
docker compose up -d
```

La app estará disponible en `http://localhost:5000`

### Con Docker directo

```bash
docker build -t rating-leads-form .
docker run -d \
  --name leads-form \
  -p 5000:5000 \
  --env-file .env \
  -v $(pwd)/credentials.json:/app/credentials.json:ro \
  rating-leads-form
```

### Desarrollo local

```bash
npm install
cp .env.example .env
# Editar .env con tus valores
npm run dev
```

### Compilar para producción

```bash
npm run build
npm start
```

## Logo personalizado

Reemplaza `public/img/logo.svg` con tu propio logo, o cambia `LOGO_URL` en el `.env` para apuntar a una URL externa.
