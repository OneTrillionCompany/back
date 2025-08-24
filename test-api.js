// Test script for CTW Hackathon Backend API
import fetch from 'node-fetch'

const API_BASE_URL = 'https://ctw-hack-backend.vercel.app'

async function testAPI() {
  console.log('🧪 Testing CTW Hackathon Backend API...')
  console.log('='.repeat(50))

  try {
    // Test 1: Health Check
    console.log('1️⃣ Testing Health Check...')
    const healthResponse = await fetch(`${API_BASE_URL}/health`)
    const healthData = await healthResponse.json()
    console.log('✅ Health Check:', healthData)
    console.log('')

    // Test 2: Chat with Claude
    console.log('2️⃣ Testing Claude Chat...')
    const chatResponse = await fetch(`${API_BASE_URL}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: 'Hello, this is a test message',
        context: 'Testing the API'
      })
    })
    const chatData = await chatResponse.json()
    console.log('✅ Claude Chat:', chatData)
    console.log('')

    // Test 3: E2B Generation (simplified)
    console.log('3️⃣ Testing E2B Generation...')
    const generateResponse = await fetch(`${API_BASE_URL}/api/e2b/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt: 'Create a simple test app',
        framework: 'nextjs'
      })
    })
    const generateData = await generateResponse.json()
    console.log('✅ E2B Generation:', generateData)
    console.log('')

    console.log('🎉 All tests completed successfully!')
    
  } catch (error) {
    console.error('❌ Test failed:', error.message)
    console.error('Stack:', error.stack)
  }
}

// Run tests
testAPI()
