// Test CORS functionality
import fetch from 'node-fetch'

const API_BASE_URL = 'https://back-wbwb.onrender.com'

async function testCORS() {
  console.log('🧪 Testing CORS functionality...')
  console.log('='.repeat(50))

  try {
    // Test 1: Simple GET request
    console.log('1️⃣ Testing GET /health...')
    const healthResponse = await fetch(`${API_BASE_URL}/health`)
    const healthData = await healthResponse.json()
    console.log('✅ Health check:', healthData)
    console.log('')

    // Test 2: POST request with headers (like frontend)
    console.log('2️⃣ Testing POST /api/gemini/process-document with headers...')
    const postResponse = await fetch(`${API_BASE_URL}/api/gemini/process-document`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Origin': 'http://localhost:5173'
      },
      body: JSON.stringify({
        fileData: 'test-data',
        fileName: 'test.pdf',
        mimeType: 'application/pdf'
      })
    })
    
    if (postResponse.ok) {
      const postData = await postResponse.json()
      console.log('✅ POST request successful:', postData)
    } else {
      console.log('❌ POST request failed:', postResponse.status, postResponse.statusText)
    }
    console.log('')

    // Test 3: OPTIONS preflight request
    console.log('3️⃣ Testing OPTIONS preflight...')
    const optionsResponse = await fetch(`${API_BASE_URL}/api/gemini/process-document`, {
      method: 'OPTIONS',
      headers: {
        'Origin': 'http://localhost:5173',
        'Access-Control-Request-Method': 'POST',
        'Access-Control-Request-Headers': 'Content-Type, Accept'
      }
    })
    
    console.log('✅ OPTIONS response status:', optionsResponse.status)
    console.log('✅ CORS headers:', {
      'Access-Control-Allow-Origin': optionsResponse.headers.get('Access-Control-Allow-Origin'),
      'Access-Control-Allow-Methods': optionsResponse.headers.get('Access-Control-Allow-Methods'),
      'Access-Control-Allow-Headers': optionsResponse.headers.get('Access-Control-Allow-Headers')
    })
    console.log('')

    console.log('🎉 All CORS tests completed!')
    
  } catch (error) {
    console.error('❌ CORS test failed:', error.message)
  }
}

// Run tests
testCORS()
