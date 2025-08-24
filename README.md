# CTW Hackathon Backend - Serverless API

Backend serverless para el proyecto CTW Hackathon con integración de E2B, Claude y Gemini.

## 🚀 Configuración Rápida

### 1. Iniciar el servidor (¡Ya está listo!)
```bash
# Opción 1: Script automático (Recomendado)
./start-dev.sh

# Opción 2: Comando directo
npm run dev
```

### 2. Configurar variables de entorno (Opcional)
El archivo `.env` ya está creado. Si quieres usar Claude y Gemini, edítalo:

```env
# API Keys
ANTHROPIC_API_KEY=your_anthropic_api_key_here
GEMINI_API_KEY=your_gemini_api_key_here

# Environment
NODE_ENV=production

# CORS Origins (comma-separated)
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173,https://your-frontend-domain.vercel.app
```

### 3. ¡Listo! El servidor estará en http://localhost:3001

### 4. Despliegue a Vercel (cuando estés listo)
```bash
npm run deploy
```

## 📡 Endpoints Disponibles

### Health Check
- `GET /health` - Verificar estado del servidor

### Chat
- `POST /api/chat` - Chat con Claude
- `POST /api/gemini/chat` - Chat con Gemini

### Document Analysis
- `POST /api/analyze-document` - Análisis de documentos con Claude
- `POST /api/gemini/process-document` - Procesamiento de documentos con Gemini

### E2B Generation
- `POST /api/e2b/generate` - Generación de aplicaciones web

## 🔧 Configuración de Vercel

### Variables de Entorno en Vercel
1. Ve a tu proyecto en Vercel Dashboard
2. Settings > Environment Variables
3. Agrega las siguientes variables:
   - `ANTHROPIC_API_KEY`
   - `GEMINI_API_KEY`
   - `NODE_ENV=production`

### Configuración de CORS
Actualiza el archivo `api/index.js` con tu dominio de frontend:

```javascript
const corsMiddleware = cors({
  origin: ['http://localhost:3000', 'http://localhost:5173', 'https://tu-dominio-frontend.vercel.app'],
  credentials: true
})
```

## 📝 Estructura del Proyecto

```
ctw-hack-backend/
├── api/
│   └── index.js          # API serverless principal
├── package.json          # Dependencias y scripts
├── vercel.json          # Configuración de Vercel
└── README.md            # Este archivo
```

## 🔄 Actualización del Frontend

Después de desplegar el backend, actualiza las URLs en el frontend:

1. **claude-sdk.ts**: Cambiar `http://localhost:3001` por tu URL de Vercel
2. **api-service.ts**: Cambiar `http://localhost:3001` por tu URL de Vercel
3. **DocumentAnalysis.tsx**: Cambiar `http://localhost:3001` por tu URL de Vercel

### Ejemplo de URL de Vercel:
```
https://tu-proyecto-backend.vercel.app
```

## 🛠️ Troubleshooting

### Error de CORS
- Verifica que tu dominio frontend esté en la lista de `ALLOWED_ORIGINS`
- Asegúrate de que las variables de entorno estén configuradas en Vercel

### Error de API Keys
- Verifica que las API keys estén configuradas correctamente
- Asegúrate de que las keys tengan los permisos necesarios

### Error de Timeout
- Las funciones serverless tienen un límite de 300 segundos
- Para operaciones largas, considera usar un enfoque asíncrono

## 📊 Monitoreo

- Los logs se pueden ver en Vercel Dashboard > Functions
- Usa el endpoint `/health` para verificar el estado del servidor
- Monitorea el uso de las APIs en los dashboards de Anthropic y Google

## 🔐 Seguridad

- Las API keys están protegidas por variables de entorno
- CORS está configurado para dominios específicos
- Las funciones serverless se ejecutan en un entorno aislado
