// API Configuration
// Update this with your backend server URL

// For development:
// - iOS Simulator: Use 'localhost' or '127.0.0.1'
// - Android Emulator: Use '10.0.2.2' (maps to host machine's localhost)
// - Physical Device: Use your computer's IP address on the same network

export const API_BASE_URL = __DEV__ 
  ? 'http://localhost:5000/api'  // Change this to your backend URL
  : 'https://your-production-api.com/api';

// For Android Emulator, use:
// export const API_BASE_URL = __DEV__ 
//   ? 'http://10.0.2.2:5000/api'
//   : 'https://your-production-api.com/api';

// For Physical Device on same network (replace with your IP):
// export const API_BASE_URL = __DEV__ 
//   ? 'http://192.168.1.xxx:5000/api'
//   : 'https://your-production-api.com/api';
