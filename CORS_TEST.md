# 🧪 Prueba de CORS desde el Navegador

## 🚀 **Paso 1: Iniciar el Backend**
```bash
cd ctw-hack-backend
node server.js
```

Deberías ver:
```
🚀 CTW Hackathon Backend running on http://localhost:3001
🌐 CORS enabled for: ALL ORIGINS (*)
```

## 🧪 **Paso 2: Probar desde el Navegador**

### **Opción A: Usar la Consola del Navegador**

1. Abre tu frontend en el navegador (http://localhost:5173)
2. Abre las DevTools (F12)
3. Ve a la pestaña Console
4. Ejecuta este código:

```javascript
// Test 1: Health check
fetch('http://localhost:3001/health')
  .then(response => response.json())
  .then(data => console.log('✅ Health check:', data))
  .catch(error => console.error('❌ Error:', error))

// Test 2: Gemini process document
fetch('http://localhost:3001/api/gemini/process-document', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    fileData: 'test-data',
    fileName: 'test.pdf',
    mimeType: 'application/pdf'
  })
})
.then(response => response.json())
.then(data => console.log('✅ Gemini process:', data))
.catch(error => console.error('❌ Error:', error))
```

### **Opción B: Usar curl desde Terminal**

```bash
# Test 1: Health check
curl http://localhost:3001/health

# Test 2: POST request
curl -X POST http://localhost:3001/api/gemini/process-document \
  -H "Content-Type: application/json" \
  -d '{"fileData":"test","fileName":"test.pdf","mimeType":"application/pdf"}'

# Test 3: OPTIONS preflight
curl -X OPTIONS http://localhost:3001/api/gemini/process-document \
  -H "Origin: http://localhost:5173" \
  -H "Access-Control-Request-Method: POST" \
  -H "Access-Control-Request-Headers: Content-Type" \
  -v
```

## 🔍 **Verificar Headers CORS**

En la respuesta del OPTIONS deberías ver:
```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type, Accept, Authorization
```

## 🎯 **Si Funciona**

Deberías ver en la consola del navegador:
```
✅ Health check: {status: "ok", timestamp: "...", ...}
✅ Gemini process: {success: true, extractedData: {...}, ...}
```

## 🚨 **Si No Funciona**

### **Verificar:**
1. ¿El backend está corriendo en puerto 3001?
2. ¿El frontend está en localhost?
3. ¿Hay errores en la consola del navegador?

### **Solución alternativa:**
Si sigue fallando, prueba con el endpoint de chat que es más simple:

```javascript
fetch('http://localhost:3001/api/chat', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    message: 'Hello',
    context: 'test'
  })
})
.then(response => response.json())
.then(data => console.log('✅ Chat:', data))
.catch(error => console.error('❌ Error:', error))
```

## 🎉 **Resultado Esperado**

Si todo funciona correctamente, las peticiones del frontend deberían funcionar sin errores de CORS.
