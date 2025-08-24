# 🚀 Guía de Despliegue - CTW Hackathon Backend

## 📋 Resumen de Configuración

Hemos configurado un backend serverless completo para el proyecto CTW Hackathon con las siguientes características:

### ✅ Lo que está configurado:

1. **Backend Serverless** (`ctw-hack-backend/`)
   - API endpoints para Claude, Gemini y E2B
   - Configuración de Vercel serverless
   - CORS configurado para frontend
   - Variables de entorno centralizadas

2. **Frontend Actualizado** (`context-its-all-ctw-hackathon/`)
   - URLs actualizadas de `localhost:3001` a Vercel
   - Configuración centralizada en `src/lib/config.ts`
   - Todos los servicios API actualizados

3. **Endpoints Disponibles:**
   - `GET /health` - Health check
   - `POST /api/chat` - Chat con Claude
   - `POST /api/gemini/chat` - Chat con Gemini
   - `POST /api/analyze-document` - Análisis de documentos
   - `POST /api/gemini/process-document` - Procesamiento con Gemini
   - `POST /api/e2b/generate` - Generación de apps web

## 🔧 Pasos para Desplegar

### 1. Configurar Variables de Entorno

Crea un archivo `.env` en `ctw-hack-backend/`:

```env
# API Keys (OBLIGATORIAS)
ANTHROPIC_API_KEY=sk-ant-api03-...
GEMINI_API_KEY=AIzaSy...

# Environment
NODE_ENV=production

# CORS Origins
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173,https://tu-frontend.vercel.app
```

### 2. Instalar Dependencias

```bash
cd ctw-hack-backend
npm install
```

### 3. Desplegar a Vercel

**Opción A: Usando el script automático**
```bash
./deploy.sh
```

**Opción B: Manual**
```bash
# Instalar Vercel CLI si no está instalado
npm install -g vercel

# Desplegar
vercel --prod
```

### 4. Configurar Variables en Vercel Dashboard

1. Ve a tu proyecto en [Vercel Dashboard](https://vercel.com/dashboard)
2. Settings > Environment Variables
3. Agrega las siguientes variables:
   - `ANTHROPIC_API_KEY` = tu API key de Anthropic
   - `GEMINI_API_KEY` = tu API key de Google
   - `NODE_ENV` = production

### 5. Actualizar URLs del Frontend

Si tu URL de Vercel es diferente, actualiza `context-its-all-ctw-hackathon/src/lib/config.ts`:

```typescript
API_BASE_URL: process.env.NODE_ENV === 'production' 
  ? 'https://tu-proyecto-backend.vercel.app'  // ← Cambiar aquí
  : 'http://localhost:3001',
```

## 🧪 Probar la API

### Usando el script de prueba:
```bash
cd ctw-hack-backend
node test-api.js
```

### Usando curl:
```bash
# Health check
curl https://tu-proyecto-backend.vercel.app/health

# Chat con Claude
curl -X POST https://tu-proyecto-backend.vercel.app/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello", "context": "test"}'
```

## 🔍 Troubleshooting

### Error de CORS
- Verifica que tu dominio frontend esté en `ALLOWED_ORIGINS`
- Asegúrate de que las variables de entorno estén configuradas

### Error de API Keys
- Verifica que las keys estén configuradas en Vercel Dashboard
- Asegúrate de que las keys tengan los permisos necesarios

### Error de Timeout
- Las funciones serverless tienen límite de 300 segundos
- Para operaciones largas, considera usar un enfoque asíncrono

## 📊 Monitoreo

- **Logs**: Vercel Dashboard > Functions
- **Health Check**: `GET /health`
- **Métricas**: Vercel Analytics

## 🔐 Seguridad

- API keys protegidas por variables de entorno
- CORS configurado para dominios específicos
- Funciones serverless en entorno aislado

## 📁 Estructura Final

```
ctw-hack-backend/
├── api/
│   └── index.js          # API serverless principal
├── package.json          # Dependencias
├── vercel.json          # Configuración de Vercel
├── deploy.sh            # Script de despliegue
├── test-api.js          # Script de pruebas
├── .env                 # Variables de entorno (crear)
├── .gitignore           # Archivos ignorados
└── README.md            # Documentación

context-its-all-ctw-hackathon/
├── src/
│   ├── lib/
│   │   ├── config.ts     # Configuración centralizada
│   │   ├── api-service.ts # Servicio API actualizado
│   │   └── claude-sdk.ts # SDK actualizado
│   └── components/
│       └── DocumentAnalysis.tsx # Componente actualizado
```

## 🎯 Próximos Pasos

1. ✅ Desplegar backend a Vercel
2. ✅ Configurar variables de entorno
3. ✅ Probar endpoints
4. ✅ Desplegar frontend actualizado
5. ✅ Probar integración completa

## 📞 Soporte

Si encuentras problemas:
1. Revisa los logs en Vercel Dashboard
2. Verifica las variables de entorno
3. Prueba los endpoints individualmente
4. Revisa la configuración de CORS
