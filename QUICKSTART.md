# Quick Start Guide

## 🚀 Getting Started

### Step 1: Start the Backend Server

Open a terminal in the `backend` folder:

```bash
cd backend
npm install  # If not already installed
npm start
```

Backend will run on: `http://localhost:5000`

### Step 2: Configure Mobile App

1. Open `mobile/config/api.config.ts`
2. Update the API URL based on your device:

   **iOS Simulator (Mac):**
   ```typescript
   export const API_BASE_URL = 'http://localhost:5000/api';
   ```

   **Android Emulator:**
   ```typescript
   export const API_BASE_URL = 'http://10.0.2.2:5000/api';
   ```

   **Physical Device:**
   - Find your computer's IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
   - Use: `http://YOUR_IP:5000/api`
   - Example: `http://192.168.1.100:5000/api`

### Step 3: Start the Mobile App

Open another terminal in the `mobile` folder:

```bash
cd mobile
npm install  # Already done
npm start
```

Then:
- Press `i` for iOS
- Press `a` for Android
- Scan QR code for physical device

## ✨ Features

### 📱 Screens
1. **Login Screen** - Sign in with email/password
2. **Register Screen** - Create new account
3. **Profile Screen** - View user info and logout

### 🔐 Authentication
- JWT token-based authentication
- Automatic token refresh
- Secure token storage
- Protected routes

## 📝 Test the App

1. **Register:**
   - Open app → Tap "Register"
   - Enter: Name, Email, Password
   - Tap "Sign Up"

2. **Login:**
   - Enter your credentials
   - Tap "Sign In"

3. **Profile:**
   - View your information
   - Pull down to refresh
   - Tap "Logout" to sign out

## ⚙️ API Endpoints

- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `POST /api/auth/refresh` - Refresh token
- `POST /api/auth/logout` - Logout
- `GET /api/protected/profile` - Get profile (requires auth)

## 🐛 Troubleshooting

**Can't connect to backend?**
- Check backend is running
- Update API URL in `config/api.config.ts`
- For Android: use `10.0.2.2` instead of `localhost`
- For physical device: use your computer's IP address

**Build errors?**
```bash
# Clear cache
npx expo start -c
```

## 📚 Documentation

For detailed information, see [SETUP.md](./SETUP.md)

## 🎯 What's Next?

- Add password reset
- Profile editing
- Profile picture upload
- Email verification
- Social login
