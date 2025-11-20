# React Native Login/Register App Setup Guide

This mobile app provides authentication UI (Login, Register, Profile) that connects to the Node.js backend API.

## Prerequisites

- Node.js installed
- Expo CLI installed globally: `npm install -g expo-cli`
- Backend server running (in the `backend` folder)
- iOS Simulator (Mac only) or Android Emulator installed

## Installation

### 1. Install Dependencies

First, install the required npm packages including AsyncStorage for token storage:

```bash
cd mobile
npm install
npm install @react-native-async-storage/async-storage
```

### 2. Configure API URL

Update the API URL in `config/api.config.ts` based on your development environment:

**For iOS Simulator:**
```typescript
export const API_BASE_URL = 'http://localhost:5000/api';
```

**For Android Emulator:**
```typescript
export const API_BASE_URL = 'http://10.0.2.2:5000/api';
```

**For Physical Device (on same network):**
```typescript
export const API_BASE_URL = 'http://YOUR_COMPUTER_IP:5000/api';
// Example: 'http://192.168.1.100:5000/api'
```

### 3. Start the Backend Server

Make sure your backend server is running:

```bash
cd ../backend
npm install
npm start
```

The backend should be running on `http://localhost:5000`

### 4. Run the Mobile App

Start the Expo development server:

```bash
cd ../mobile
npm start
```

Then choose your platform:
- Press `i` for iOS Simulator (Mac only)
- Press `a` for Android Emulator
- Scan QR code with Expo Go app for physical device

## Project Structure

```
mobile/
├── app/
│   ├── (auth)/                 # Authentication screens
│   │   ├── login.tsx          # Login screen
│   │   ├── register.tsx       # Register screen
│   │   ├── profile.tsx        # Profile screen
│   │   └── +layout.tsx        # Auth layout
│   ├── (tabs)/                # Tab navigation
│   │   └── index.tsx          # Home screen
│   └── _layout.tsx            # Root layout with AuthProvider
├── context/
│   └── AuthContext.tsx        # Authentication context & hooks
├── services/
│   └── api.ts                 # API service for backend calls
├── config/
│   └── api.config.ts          # API URL configuration
└── components/                # Reusable components
```

## Features

### 1. Login Screen
- Email and password input
- Form validation
- Loading state
- Error handling
- Navigation to register screen

### 2. Register Screen
- Full name, email, password inputs
- Password confirmation
- Form validation
- Success/error alerts
- Auto-navigation to login after success

### 3. Profile Screen
- Display user information (ID, name, email)
- Avatar with user's initial
- Pull-to-refresh functionality
- Logout functionality
- Protected route (requires authentication)

### 4. Authentication Features
- JWT token management (access & refresh tokens)
- Automatic token refresh on expiry
- Secure token storage using AsyncStorage
- Protected routes
- Global authentication state

## API Endpoints Used

The mobile app connects to these backend endpoints:

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - Logout
- `GET /api/protected/profile` - Get user profile (protected)

## How to Use

1. **Register a New User:**
   - Launch the app
   - Tap "Sign Up" on the home screen or login screen
   - Fill in name, email, and password
   - Tap "Sign Up"
   - You'll be redirected to login

2. **Login:**
   - Enter your email and password
   - Tap "Sign In"
   - You'll be redirected to the home screen

3. **View Profile:**
   - After login, tap "View Profile" on home screen
   - Or navigate via the tabs
   - Pull down to refresh profile data
   - Tap "Logout" to sign out

## Troubleshooting

### Cannot connect to backend:

**Problem:** Network request failed or connection refused

**Solutions:**
1. Ensure backend is running on port 5000
2. Update API URL in `config/api.config.ts`:
   - Use `10.0.2.2` for Android Emulator
   - Use your computer's IP for physical devices
3. Disable firewalls temporarily
4. Check backend console for errors

### AsyncStorage errors:

**Problem:** Module not found or AsyncStorage issues

**Solution:**
```bash
npm install @react-native-async-storage/async-storage
npx expo install @react-native-async-storage/async-storage
```

### Build errors:

**Problem:** Metro bundler or build issues

**Solution:**
```bash
# Clear cache and restart
npx expo start -c
```

### Navigation errors:

**Problem:** Route not found or navigation issues

**Solution:**
- Make sure all route files are in correct folders
- Restart the development server
- Check that file names match exactly (case-sensitive)

## Environment Variables (Optional)

You can create a `.env` file for configuration:

```env
EXPO_PUBLIC_API_URL=http://localhost:5000/api
```

Then update `api.config.ts`:
```typescript
export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5000/api';
```

## Testing

### Test the Complete Flow:

1. Start backend server
2. Start mobile app
3. Register a new user
4. Login with credentials
5. View profile
6. Refresh profile (pull down)
7. Logout
8. Try logging in again

### Test API Endpoints Manually:

Use tools like Postman or curl to test backend endpoints before testing in the app.

## Additional Notes

- Tokens are stored securely in AsyncStorage
- Access token expires in 15 minutes
- Refresh token expires in 7 days
- App automatically refreshes expired tokens
- All sensitive data is transmitted over HTTPS in production

## Next Steps

- Add password reset functionality
- Implement edit profile feature
- Add profile picture upload
- Add form validation with better UX
- Implement biometric authentication
- Add onboarding screens
- Add social login (Google, Facebook)

## Support

For issues or questions:
1. Check the backend is running properly
2. Verify API URLs are correct
3. Check console logs for errors
4. Ensure all dependencies are installed
