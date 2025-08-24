#!/bin/bash

# CTW Hackathon Backend - Development Server Startup Script
echo "🚀 Iniciando servidor de desarrollo CTW Hackathon Backend..."

# Check if .env file exists
if [ ! -f .env ]; then
    echo "⚠️  Archivo .env no encontrado. Creando desde env.example..."
    cp env.example .env
    echo "📝 Archivo .env creado. Por favor, edítalo con tus API keys:"
    echo "   - ANTHROPIC_API_KEY"
    echo "   - GEMINI_API_KEY"
    echo ""
    echo "🔑 Puedes obtener las API keys en:"
    echo "   - Anthropic: https://console.anthropic.com/"
    echo "   - Google Gemini: https://makersuite.google.com/app/apikey"
    echo ""
    read -p "¿Quieres continuar sin configurar las API keys? (y/n): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "❌ Configura las API keys primero y vuelve a ejecutar este script"
        exit 1
    fi
fi

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependencias..."
    npm install
fi

# Start the development server
echo "🚀 Iniciando servidor en http://localhost:3001..."
echo "📋 Endpoints disponibles:"
echo "   GET  /"
echo "   GET  /health"
echo "   POST /api/chat"
echo "   POST /api/analyze-document"
echo "   POST /api/gemini/process-document"
echo "   POST /api/gemini/chat"
echo "   POST /api/e2b/generate"
echo ""
echo "🛑 Presiona Ctrl+C para detener el servidor"
echo ""

npm run dev
