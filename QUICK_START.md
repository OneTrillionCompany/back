# 🚀 Inicio Rápido - CTW Hackathon Backend

## ✅ El backend ya está configurado y funcionando!

### 🎯 Cómo iniciar el servidor:

**Opción 1: Script automático (Recomendado)**
```bash
./start-dev.sh
```

**Opción 2: Comando directo**
```bash
npm run dev
# o
node server.js
```

### 🌐 El servidor estará disponible en:
- **URL**: http://localhost:3001
- **Health Check**: http://localhost:3001/health
- **API Base**: http://localhost:3001/api

### 📋 Endpoints disponibles:
- `GET /` - Información del servidor
- `GET /health` - Health check
- `POST /api/chat` - Chat con Claude
- `POST /api/analyze-document` - Análisis de documentos
- `POST /api/gemini/process-document` - Procesamiento con Gemini
- `POST /api/gemini/chat` - Chat con Gemini
- `POST /api/e2b/generate` - Generación de apps web

### 🔧 Configuración de API Keys (Opcional):

Si quieres usar las funcionalidades de Claude y Gemini, edita el archivo `.env`:

```env
ANTHROPIC_API_KEY=sk-ant-api03-your-key-here
GEMINI_API_KEY=AIzaSy-your-key-here
```

**Obtener API Keys:**
- **Anthropic**: https://console.anthropic.com/
- **Google Gemini**: https://makersuite.google.com/app/apikey

### 🧪 Probar el servidor:

```bash
# Health check
curl http://localhost:3001/health

# Chat con Claude
curl -X POST http://localhost:3001/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello", "context": "test"}'
```

### 🔄 Frontend ya está configurado:

El frontend en `context-its-all-ctw-hackathon/` ya está configurado para usar:
- **Desarrollo**: http://localhost:3001
- **Producción**: https://ctw-hack-backend.vercel.app

### 🛑 Detener el servidor:
Presiona `Ctrl+C` en la terminal donde está ejecutándose.

---

## 🎉 ¡Listo para usar!

El backend está funcionando y el frontend ya está configurado para conectarse a él. Puedes empezar a usar la aplicación inmediatamente.
