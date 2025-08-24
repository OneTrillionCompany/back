// Backend serverless con E2B integration para Vercel
import 'dotenv/config'
import cors from 'cors'

// Initialize Anthropic client lazily
let anthropic = null
async function getAnthropic() {
  if (!anthropic) {
    const { Anthropic } = await import('@anthropic-ai/sdk')
    anthropic = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
    })
  }
  return anthropic
}

// Store active sandboxes in memory (in production, use a database)
const activeSandboxes = new Map()
const sandboxMetadata = new Map()

// Helper functions
function generateProjectName(prompt) {
  const words = prompt.toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .split(/\s+/)
    .filter(word => word.length > 2)
    .slice(0, 3)
  
  const name = words.length > 0 ? words.join('-') : 'my-app'
  return `${name}-${Date.now().toString().slice(-4)}`
}

async function generateCodeWithClaude(prompt, framework) {
  const anthropicClient = await getAnthropic()
  const message = await anthropicClient.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 4000,
    messages: [{
      role: 'user',
      content: `# Rappi App Generator - Sistema Completo de Diseño

Eres un experto desarrollador web especializado en crear aplicaciones móviles para **Rappi**, la plataforma de entregas todo-en-uno. Tu misión: "Hacer la vida urbana más fácil, rápida y conveniente".

## SOLICITUD DEL USUARIO
"${prompt}"

## 🧬 IDENTIDAD DE MARCA RAPPI
- **Slogan**: "Si tienes Rappi, tienes todo."
- **Tono**: juvenil, tecnológica, eficiente, humana, energética
- **Promesa**: Entrega inmediata, experiencia fluida y atención cercana
- **Target**: millennials, gen Z, profesionales urbanos

## 🎨 SISTEMA DE COLORES OFICIAL

### Colores Principales
- **Rappi Orange**: #FF441F (backgrounds hero, buttons CTA, iconos destacados)
- **Blanco**: #FFFFFF
- **Gris Claro**: #F7F7F7
- **Gris Medio**: #BDBDBD
- **Gris Oscuro**: #424242

### Colores de Acento
- **Success Green**: #00C853
- **Alert Red**: #D32F2F
- **Info Blue**: #2196F3
- **Highlight Yellow**: #FFEB3B

### Fondos por Categoría
- **Super**: #B6F075
- **Restaurantes**: #FF7043
- **Farmacia**: #B3E5FC
- **Tecnología**: #D1C4E9
- **Licores**: #FFF9C4
- **Turbo**: #C8E6C9

### Gradientes de Botones
- **Principal**: linear-gradient(#FF5E3A, #FF2A68)

## 🔠 TIPOGRAFÍA ROBOTO

### Jerarquía Visual
- **H1**: 36px, peso 700, line-height 44px
- **H2**: 28px, peso 600
- **H3**: 20px, peso 500
- **Body**: 16px, peso 400
- **Caption**: 12px, peso 300
- **CTA Text**: Mayúsculas, peso 600+, centrado

## 🧩 SISTEMA DE DISEÑO

### Layout
- **Sistema de espaciado**: 8pt grid
- **Card padding**: 16px
- **Section gap**: 24-32px
- **Max width**: 1280px

### Bordes
- **Botones**: 999px (pill)
- **Cards**: 16px
- **Inputs**: 12px

### Sombras
- **Light**: 0px 1px 4px rgba(0,0,0,0.1)
- **Medium**: 0px 4px 8px rgba(0,0,0,0.15)

### Botones Especificados
1. **Primary**: background #FF441F, text #FFFFFF, shape pill, hover-lighten, tap-scale
2. **Secondary**: outline #FF441F, text #FF441F
3. **Blue Promo**: background #007BFF, text #FFFFFF, fontWeight 600

### Inputs
- **Estilo**: ghost with icon
- **Border**: soft gray
- **Focus**: highlight orange glow

## 📲 EXPERIENCIA DE USUARIO

### Flujo de Entrada
1. **Ubicación primero**: "¿Dónde quieres recibir tu compra?"
2. **Luego categorías**

### Microcopies Oficiales
- **Input placeholder**: "¿Dónde quieres recibir tu compra?"
- **Login prompt**: "Iniciar sesión para ver tus direcciones recientes"
- **CTA default**: "¡Pide ya!"
- **Promo**: "Descubre las promociones que tenemos para ti"

### Navegación
- **Tipo**: Bottom Navigation en móvil
- **Secciones**: Inicio, Ofertas, Favoritos, Cuenta
- **Colores**: #FF441F activo, gris inactivo

### Interacciones
- **Efecto toque**: elevación + sombreado
- **Cambios estado**: cambio de color y animación suave
- **Feedback**: notificaciones suaves, microinteracciones

## 🖼️ LENGUAJE VISUAL

### Iconografía
- **Estilo**: Flat vector, 3D-styled emojis, filled, rounded corners
- **Tamaños**: 24px o 32px
- **Colores**: primary orange, category-specific backgrounds

### Lenguaje
- **Voz**: casual, positiva, directa
- **Ejemplos**: "¡Tu pedido va en camino! 🚴‍♂️", "¡Listo para disfrutar! 🍔"
- **Emojis**: compatibles Android/iOS, expresivos pero no saturados

## 💡 EMOCIONES ESPERADAS
- **Principales**: comodidad, agilidad, diversión, confianza, solución rápida
- **Pantalla inicio**: "¡Todo lo que necesitas en un solo lugar!"
- **Espera repartidor**: "Tu pedido está en camino 🛵"
- **Búsqueda**: "Estamos encontrando lo mejor para ti 👀"
- **Promociones**: "¡Aprovecha antes de que se acabe!"

## 🔐 ACCESIBILIDAD
- **Contraste texto**: AA WCAG mínimo
- **Botones mínimo**: 48px tap target
- **Navegación teclado**: soportada
- **Alt text**: obligatorio
- **Aria roles**: implementados

## INSTRUCCIONES CRÍTICAS DE EJECUCIÓN

**RESPONDE ÚNICAMENTE CON CÓDIGO HTML COMPLETO Y FUNCIONAL**
- NO incluyas explicaciones, comentarios adicionales o texto fuera del código HTML
- NO uses JSX, React, Vue o cualquier framework
- El código debe ser un archivo HTML completo y funcional

## ELEMENTOS OBLIGATORIOS DE LA INTERFAZ

1. **Header Rappi** con:
   - Logo "Rappi" en #FF441F
   - "¿Dónde quieres recibir tu compra?" con icono ubicación
   - Icono cuenta/perfil
   - Fondo blanco con shadow light

2. **Barra de búsqueda**:
   - Border radius 12px, ghost style with icon
   - Placeholder contextual
   - Focus con orange glow

3. **Categorías horizontales**:
   - Scroll horizontal, iconos 32px
   - Fondos por categoría especificados
   - Nombres en Roboto 12px/300

4. **Cards de productos**:
   - Border radius 16px, padding 16px
   - Shadow medium
   - Precios en format COP
   - Ratings con estrellas
   - Tiempo entrega

5. **Botones**:
   - Pill shape (999px)
   - Primary: #FF441F con gradient opcional
   - CTAs en mayúsculas, peso 600+
   - Efectos hover y tap

6. **Bottom Navigation**:
   - Inicio, Ofertas, Favoritos, Cuenta
   - Iconos 24px
   - Activo: #FF441F, inactivo: #BDBDBD

## RESTRICCIONES
- Mobile-first (375px base)
- Sistema 8pt spacing
- Font family: Roboto, sans-serif
- Colores EXACTOS especificados
- Microcopies oficiales de Rappi
- NO crear blogs o landing pages
- SÍ crear mockups funcionales de app móvil

## FORMATO DE RESPUESTA
*IMPORTANTE: Responde ÚNICAMENTE con el código HTML completo, sin texto adicional.*

Crea una interfaz móvil auténtica de Rappi que refleje perfectamente la identidad de marca, sistema de colores, tipografía y UX patterns oficiales.`
    }]
  })
  
  // Handle Claude 4 refusal responses
  if (message.stop_reason === 'refusal') {
    console.log('⚠️ Claude refused to generate code')
    return generateFallbackCode(prompt, framework)
  }

  const response = message.content[0]
  if (response.type === 'text') {
    // Claude now returns HTML directly, not JSON
    return response.text.trim()
  }
  
  return generateFallbackCode(prompt, framework)
}

function generateFallbackCode(prompt, framework) {
  // Return 1995-style HTML fallback that Babel CANNOT transform
  return '<!DOCTYPE html><html><head><title>App</title><style>body{margin:0;font-family:Arial;background:#667eea;padding:20px}div{background:white;padding:20px;text-align:center;border-radius:10px;max-width:400px;margin:0 auto}button{background:#007bff;color:white;border:none;padding:10px;cursor:pointer}</style></head><body><div><h1>App Generated</h1><p>Request: ' + prompt + '</p><button onclick="alert(' + "'" + 'Working!' + "'" + ')">Test</button></div><script>var message=' + "'" + 'Hello from 1995!' + "'" + ';console.log(message);</script></body></html>'
}

// CORS middleware - Allow all origins
const corsMiddleware = cors({
  origin: '*',
  credentials: false,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Origin', 'Accept']
})

// Health check endpoint
export async function GET(request) {
  try {
    const url = new URL(request.url)
    
    if (url.pathname === '/health' || url.pathname === '/api/health') {
      return new Response(JSON.stringify({ 
        status: 'ok', 
        timestamp: new Date().toISOString(),
        activeSandboxes: activeSandboxes.size
      }), {
        headers: { 
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With, Origin, Accept'
        }
      })
    }
    
    return new Response(JSON.stringify({
      message: 'CTW Hackathon Backend API',
      status: 'running',
      endpoints: [
        'GET /health',
        'POST /api/chat',
        'POST /api/analyze-document',
        'POST /api/gemini/process-document',
        'POST /api/gemini/chat',
        'POST /api/e2b/generate'
      ]
    }), {
      headers: { 'Content-Type': 'application/json' }
    })
  } catch (error) {
    return new Response(JSON.stringify({
      error: error.message,
      status: 'error'
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    })
  }
}

// Chat endpoint for regular AI responses
export async function POST(request) {
  const url = new URL(request.url)
  
  // Handle OPTIONS preflight requests
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With, Origin, Accept',
        'Access-Control-Allow-Credentials': 'false'
      }
    })
  }
  
  const body = await request.json()
  
  // Apply CORS
  const corsResponse = await new Promise((resolve) => {
    corsMiddleware(request, {
      setHeader: (name, value) => {},
      status: (code) => ({ code }),
      json: (data) => resolve(new Response(JSON.stringify(data), {
        headers: { 'Content-Type': 'application/json' }
      }))
    }, () => {})
  })
  
  if (corsResponse) return corsResponse
  
  try {
    if (url.pathname === '/api/chat') {
      const { message, context } = body
      
      if (!message) {
        return new Response(JSON.stringify({
          success: false,
          error: 'Message is required'
        }), { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        })
      }
      
      console.log(`💬 Processing chat message: "${message.substring(0, 50)}..."`)
      
      const anthropicClient = await getAnthropic()
      const claudeMessage = await anthropicClient.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 200,
        messages: [{
          role: 'user',
          content: `${context || 'Eres un asistente útil. Da respuestas muy cortas y concisas, máximo 2 líneas. Si el usuario quiere crear algo, responde "¡Perfecto! Voy a crear eso para ti ahora mismo." y nada más.'}\n\nUsuario: ${message}`
        }]
      })
      
      if (claudeMessage.stop_reason === 'refusal') {
        console.log('⚠️ Claude refused to respond')
        return new Response(JSON.stringify({
          success: false,
          error: 'Content refused by Claude',
          message: 'Claude declined to respond to this request'
        }), { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        })
      }

      const response = claudeMessage.content[0]
      if (response.type === 'text') {
        console.log(`✅ Chat response generated`)
        
        return new Response(JSON.stringify({
          success: true,
          response: response.text,
          message: 'Chat response generated successfully'
        }), {
          headers: { 'Content-Type': 'application/json' }
        })
      } else {
        throw new Error('Invalid response from Claude API')
      }
    }
    
    // Document analysis endpoint
    if (url.pathname === '/api/analyze-document') {
      const { fileContent, fileName, prompt } = body
      
      if (!fileContent || !prompt) {
        return new Response(JSON.stringify({
          success: false,
          error: 'File content and prompt are required'
        }), { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        })
      }
      
      console.log(`🔍 Analyzing document: ${fileName}`)
      
      const anthropicClient = await getAnthropic()
      const message = await anthropicClient.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 2000,
        messages: [{
          role: 'user',
          content: prompt
        }]
      })
      
      if (message.stop_reason === 'refusal') {
        console.log('⚠️ Claude refused to analyze document')
        return new Response(JSON.stringify({
          success: false,
          error: 'Document analysis refused by Claude',
          message: 'Claude declined to analyze this document'
        }), { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        })
      }

      const response = message.content[0]
      if (response.type === 'text') {
        console.log(`✅ Document analysis completed`)
        
        return new Response(JSON.stringify({
          success: true,
          analysis: response.text,
          fileName,
          message: 'Document analyzed successfully'
        }), {
          headers: { 'Content-Type': 'application/json' }
        })
      } else {
        throw new Error('Invalid response from Claude API')
      }
    }
    
    // Gemini document processing endpoint
    if (url.pathname === '/api/gemini/process-document') {
      const { fileData, fileName, mimeType, customPrompt } = body
      
      if (!fileData || !fileName || !mimeType) {
        return new Response(JSON.stringify({
          success: false,
          error: 'File data, name, and MIME type are required'
        }), { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        })
      }
      
      if (!process.env.GEMINI_API_KEY) {
        return new Response(JSON.stringify({
          success: false,
          error: 'GEMINI_API_KEY not configured'
        }), { 
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        })
      }
      
      console.log(`🔍 Processing document with Gemini: ${fileName} (${mimeType})`)
      
      // Import Google Generative AI
      const { GoogleGenerativeAI } = await import('@google/generative-ai')
      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
      
      // Get the model
      const model = genAI.getGenerativeModel({ 
        model: "gemini-2.0-flash-exp" 
      })

      // Prepare extraction prompt
      const extractionPrompt = customPrompt || `
Analiza este documento PDF y extrae información estructurada en formato JSON. 

El documento puede ser un PRD (Product Requirements Document), especificación técnica, wireframes, o documentos de diseño.

Estructura el JSON de la siguiente manera:
{
  "documentType": "PRD" | "wireframes" | "technical_spec" | "design_doc" | "other",
  "title": "título del documento",
  "summary": "resumen ejecutivo en 2-3 oraciones",
  "sections": [
    {
      "title": "nombre de la sección",
      "content": "contenido principal",
      "type": "introduction" | "requirements" | "features" | "flow" | "technical" | "other"
    }
  ],
  "requirements": [
    "lista de requisitos funcionales y no funcionales identificados"
  ],
  "userFlows": [
    {
      "name": "nombre del flujo",
      "steps": ["paso 1", "paso 2", "..."],
      "screens": ["pantalla 1", "pantalla 2", "..."],
      "priority": "high" | "medium" | "low"
    }
  ],
  "features": [
    {
      "name": "nombre de la funcionalidad",
      "description": "descripción detallada",
      "priority": "high" | "medium" | "low",
      "components": ["componente UI 1", "componente UI 2", "..."]
    }
  ],
  "technicalSpecs": [
    {
      "category": "frontend" | "backend" | "database" | "integration" | "other",
      "requirements": ["especificación técnica 1", "..."]
    }
  ]
}

IMPORTANTE:
- Si hay imágenes, wireframes o diagramas, describe su contenido en detalle
- Identifica todos los componentes UI mencionados o mostrados
- Extrae flujos de usuario paso a paso
- Prioriza features según importancia mencionada o inferida
- Si el documento está en español, mantén el contenido en español
- Si hay información incompleta, indica "información no disponible"

Responde ÚNICAMENTE con el JSON válido, sin texto adicional.
`

      // Prepare the content with file data
      const imagePart = {
        inlineData: {
          data: fileData,
          mimeType: mimeType,
        },
      }

      console.log('🔍 Sending request to Gemini API...')

      // Generate content
      const result = await model.generateContent([extractionPrompt, imagePart])
      const response = await result.response
      const text = response.text()

      console.log('🔍 Gemini raw response received')

      // Try to parse JSON
      let extractedData
      try {
        // Clean the text to extract only JSON
        const jsonMatch = text.match(/\{[\s\S]*\}/)
        const jsonText = jsonMatch ? jsonMatch[0] : text
        extractedData = JSON.parse(jsonText)
        
        console.log('✅ Document processed successfully with Gemini')
      } catch (parseError) {
        console.warn('⚠️ Failed to parse JSON, using raw text')
        // If JSON parsing fails, create basic structure
        extractedData = {
          documentType: 'other',
          title: fileName,
          summary: text.substring(0, 200) + '...',
          sections: [{
            title: 'Contenido extraído',
            content: text,
            type: 'other'
          }],
          requirements: [],
          userFlows: [],
          features: []
        }
      }

      const documentId = `doc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

      return new Response(JSON.stringify({
        success: true,
        extractedData,
        documentId,
        fileName,
        message: 'Document processed successfully with Gemini'
      }), {
        headers: { 'Content-Type': 'application/json' }
      })
    }
    
    // Gemini chat endpoint for natural conversations
    if (url.pathname === '/api/gemini/chat') {
      const { message, context, conversationHistory = [] } = body
      
      if (!message) {
        return new Response(JSON.stringify({
          success: false,
          error: 'Message is required'
        }), { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        })
      }
      
      if (!process.env.GEMINI_API_KEY) {
        return new Response(JSON.stringify({
          success: false,
          error: 'GEMINI_API_KEY not configured'
        }), { 
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        })
      }
      
      console.log(`💬 Processing Gemini chat: "${message.substring(0, 50)}..."`)
      
      // Import Google Generative AI
      const { GoogleGenerativeAI } = await import('@google/generative-ai')
      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
      
      // Get the model - using latest Gemini model
      const model = genAI.getGenerativeModel({ 
        model: "gemini-2.0-flash-exp" 
      })

      // Build conversation context
      let fullPrompt = `Eres un asistente inteligente de Rappi Creator, una plataforma para crear aplicaciones web a partir de documentos PRD.

INSTRUCCIONES IMPORTANTES:
- Responde de manera natural, útil y conversacional
- Si el usuario quiere CREAR, GENERAR, CONSTRUIR algo (app, página, sitio web, etc.), responde: "¡Perfecto! Voy a crear eso para ti ahora mismo." y nada más
- Para preguntas normales, responde de manera informativa y útil
- Mantén las respuestas concisas pero completas
- Usa un tono amigable y profesional

CONTEXTO ADICIONAL:
${context || 'Usuario interactuando con Rappi Creator'}

HISTORIAL DE CONVERSACIÓN:
${conversationHistory.map((msg) => `${msg.role}: ${msg.content}`).join('\n')}

USUARIO: ${message}`

      console.log('🔍 Sending request to Gemini for chat...')

      // Generate chat response
      const result = await model.generateContent(fullPrompt)
      const response = await result.response
      const text = response.text()

      console.log('✅ Gemini chat response generated')

      return new Response(JSON.stringify({
        success: true,
        response: text,
        message: 'Chat response generated successfully with Gemini'
      }), {
        headers: { 'Content-Type': 'application/json' }
      })
    }
    
    // E2B generate endpoint (simplified for serverless)
    if (url.pathname === '/api/e2b/generate') {
      const { prompt, framework = 'nextjs' } = body
      
      if (!prompt) {
        return new Response(JSON.stringify({
          success: false,
          error: 'Prompt is required'
        }), { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        })
      }
      
      console.log(`🤖 Generating ${framework} app for: "${prompt}"`)
      
      try {
        // Generate HTML directly with Claude (simplified approach)
        console.log(`🧠 Generating HTML with Claude 4 Sonnet...`)
        const generatedHTML = await generateCodeWithClaude(prompt, framework)
        
        // Create a simple static HTML response
        const projectName = generateProjectName(prompt)
        const sandboxId = `sandbox_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
        
        console.log(`✅ HTML generated for project: ${projectName}`)
        
        return new Response(JSON.stringify({
          success: true,
          sandboxId,
          projectName,
          framework,
          htmlContent: generatedHTML,
          message: 'Web application generated successfully',
          generationTime: Date.now(),
          serverless: true
        }), {
          headers: { 'Content-Type': 'application/json' }
        })
        
      } catch (error) {
        console.error('❌ Generation failed:', error)
        
        const errorMessage = error instanceof Error ? error.message : 'Unknown error'
        
        return new Response(JSON.stringify({
          success: false,
          error: errorMessage,
          message: 'Failed to generate web application',
          timestamp: new Date().toISOString()
        }), { 
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        })
      }
    }
    
    return new Response('Not Found', { status: 404 })
    
  } catch (error) {
    console.error('❌ API Error:', error)
    
    return new Response(JSON.stringify({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      message: 'Internal server error'
    }), { 
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    })
  }
}
