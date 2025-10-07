// Simple test script to verify backend setup
import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

async function testSetup() {
  console.log('🧪 Testing Event Management Backend Setup...\n');

  try {
    // Test 1: Health Check
    console.log('1. Testing health endpoint...');
    const healthResponse = await axios.get(`${API_BASE}/health`);
    console.log('✅ Health check passed:', healthResponse.data.message);
  } catch (error) {
    console.log('❌ Health check failed:', error.message);
    return;
  }

  try {
    // Test 2: Admin Login
    console.log('\n2. Testing admin login...');
    const loginResponse = await axios.post(`${API_BASE}/admin/login`, {
      email: 'admin@kec.edu',
      password: 'Admin@12345'
    }, {
      withCredentials: true
    });
    
    if (loginResponse.data.success) {
      console.log('✅ Admin login successful:', loginResponse.data.message);
      console.log('   Admin info:', loginResponse.data.admin);
    } else {
      console.log('❌ Admin login failed:', loginResponse.data.message);
    }
  } catch (error) {
    console.log('❌ Admin login failed:', error.response?.data?.message || error.message);
  }

  try {
    // Test 3: Protected Route (should fail without token)
    console.log('\n3. Testing protected route without token...');
    await axios.get(`${API_BASE}/admin/me`);
    console.log('❌ Protected route should have failed but didn\'t');
  } catch (error) {
    if (error.response?.status === 401) {
      console.log('✅ Protected route correctly rejected unauthorized access');
    } else {
      console.log('❌ Unexpected error:', error.message);
    }
  }

  console.log('\n🎉 Backend setup test completed!');
  console.log('\n📝 Next steps:');
  console.log('1. Start the frontend: cd project && npm run dev');
  console.log('2. Open http://localhost:5173');
  console.log('3. Click "Admin Login" and use: admin@kec.edu / Admin@12345');
}

testSetup().catch(console.error);
