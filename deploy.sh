#!/bin/bash

# CTW Hackathon Backend Deployment Script
echo "🚀 Iniciando despliegue del backend CTW Hackathon..."

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "❌ Vercel CLI no está instalado. Instalando..."
    npm install -g vercel
fi

# Check if .env file exists
if [ ! -f .env ]; then
    echo "⚠️  Archivo .env no encontrado. Creando ejemplo..."
    cat > .env << EOF
# API Keys
ANTHROPIC_API_KEY=your_anthropic_api_key_here
GEMINI_API_KEY=your_gemini_api_key_here

# Environment
NODE_ENV=production

# CORS Origins (comma-separated)
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173,https://your-frontend-domain.vercel.app
EOF
    echo "📝 Por favor, edita el archivo .env con tus API keys antes de continuar"
    echo "🔑 Necesitas configurar:"
    echo "   - ANTHROPIC_API_KEY"
    echo "   - GEMINI_API_KEY"
    exit 1
fi

# Install dependencies
echo "📦 Instalando dependencias..."
npm install

# Deploy to Vercel
echo "🚀 Desplegando a Vercel..."
vercel --prod

echo "✅ Despliegue completado!"
echo "📋 Próximos pasos:"
echo "1. Configura las variables de entorno en Vercel Dashboard"
echo "2. Actualiza las URLs en el frontend si es necesario"
echo "3. Prueba los endpoints con el health check"
