# Etsy Listing Generator 🛍️

Sube una foto de tu producto → obtén un listing completo optimizado para Etsy con título SEO, descripción, 13 tags, categoría y precio sugerido.

## Setup en Vercel (5 minutos)

### 1. Sube este repositorio a GitHub
- Ve a github.com → New repository
- Nómbralo `etsy-agent`
- Sube todos estos archivos

### 2. Importa en Vercel
- Ve a vercel.com → Add New Project
- Conecta tu cuenta de GitHub
- Selecciona el repositorio `etsy-agent`
- Haz clic en Deploy

### 3. Añade tu API Key de Anthropic
- En Vercel, ve a tu proyecto → Settings → Environment Variables
- Añade una variable:
  - **Name:** `ANTHROPIC_API_KEY`
  - **Value:** tu API key de Anthropic (la encuentras en console.anthropic.com)
- Haz clic en Save
- Ve a Deployments → Redeploy

### 4. ¡Listo!
Tu agente estará disponible en `tu-proyecto.vercel.app`

## Estructura del proyecto
```
etsy-agent/
├── api/
│   └── generate.js      # Backend: llama a la API de Anthropic
├── public/
│   └── index.html       # Frontend: interfaz de usuario
├── vercel.json          # Configuración de Vercel
└── README.md
```
