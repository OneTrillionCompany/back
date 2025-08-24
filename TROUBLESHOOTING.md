# 🔧 Solución de Problemas - Error de CORS

## 🚨 **Problema Detectado**

El frontend está intentando hacer peticiones a `https://ctw-hack-backend.vercel.app` pero está fallando porque:
1. El backend de Vercel requiere autenticación
2. Los headers son "provisionales" (la petición no se completa)

## ✅ **Solución: Usar Backend Local**

### 1. **Iniciar el Backend Local**
```bash
cd ctw-hack-backend
node server.js
```

**Deberías ver:**
```
🚀 CTW Hackathon Backend running on http://localhost:3001
🌐 CORS enabled for: ALL ORIGINS (*)
```

### 2. **Verificar que Funciona**
```bash
curl http://localhost:3001/health
```

**Respuesta esperada:**
```json
{"status":"ok","timestamp":"...","activeSandboxes":0,"message":"CTW Hackathon Backend - Development Server"}
```

### 3. **Probar Endpoint Específico**
```bash
curl -X POST http://localhost:3001/api/gemini/process-document \
  -H "Content-Type: application/json" \
  -d '{"fileData":"test","fileName":"test.pdf","mimeType":"application/pdf"}'
```

## 🔧 **Configuración del Frontend**

El frontend ya está configurado para usar localhost automáticamente cuando detecta que está corriendo en desarrollo.

### **Verificar Configuración:**
```typescript
// context-its-all-ctw-hackathon/src/lib/config.ts
export const config = {
  getApiUrl: () => {
    // Force localhost for development
    if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
      return 'http://localhost:3001'
    }
    return process.env.NODE_ENV === 'production' 
      ? 'https://ctw-hack-backend.vercel.app'
      : 'http://localhost:3001'
  }
}
```

## 🎯 **Pasos para Solucionar**

### **Opción 1: Desarrollo Local (Recomendado)**
```bash
# Terminal 1: Backend
cd ctw-hack-backend
node server.js

# Terminal 2: Frontend
cd context-its-all-ctw-hackathon
npm run dev
```

### **Opción 2: Solo Backend**
```bash
cd ctw-hack-backend
./start-dev.sh
```

## 🔍 **Verificar que Funciona**

1. **Backend corriendo**: http://localhost:3001/health
2. **Frontend corriendo**: http://localhost:5173
3. **Peticiones funcionando**: Sin errores de CORS en DevTools

## 🚨 **Si Sigue Fallando**

### **Verificar puertos:**
- Backend: Puerto 3001
- Frontend: Puerto 5173 (o el que use)

### **Verificar CORS:**
```bash
curl -H "Origin: http://localhost:5173" -X OPTIONS http://localhost:3001/api/gemini/process-document
```

### **Verificar firewall:**
- Asegúrate de que el puerto 3001 no esté bloqueado

## 🎉 **Resultado Esperado**

Después de seguir estos pasos, las peticiones del frontend deberían funcionar correctamente sin errores de CORS.
