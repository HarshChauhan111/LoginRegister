# ✅ Setup Checklist

Use this checklist to ensure everything is set up correctly.

## Backend Setup

- [ ] Navigate to `backend` folder
- [ ] Run `npm install`
- [ ] Create `.env` file with:
  ```
  PORT=5000
  MONGO_URI=your_mongodb_connection_string
  JWT_SECRET=your_secret_key
  JWT_REFRESH_SECRET=your_refresh_secret_key
  ```
- [ ] Start backend: `npm start`
- [ ] Verify backend is running on `http://localhost:5000`
- [ ] Test endpoint: Visit `http://localhost:5000/api` in browser

## Mobile Setup

- [ ] Navigate to `mobile` folder
- [ ] Dependencies already installed ✓
- [ ] `@react-native-async-storage/async-storage` installed ✓
- [ ] Configure API URL in `config/api.config.ts`
  - [ ] For iOS Simulator: `http://localhost:5000/api`
  - [ ] For Android Emulator: `http://10.0.2.2:5000/api`
  - [ ] For Physical Device: `http://YOUR_IP:5000/api`

## Files Created ✓

- [x] `app/(auth)/login.tsx` - Login screen
- [x] `app/(auth)/register.tsx` - Register screen
- [x] `app/(auth)/profile.tsx` - Profile screen
- [x] `app/(auth)/+layout.tsx` - Auth navigation layout
- [x] `app/(auth)/index.tsx` - Auth index redirect
- [x] `app/index.tsx` - Root index redirect
- [x] `app/_layout.tsx` - Updated with AuthProvider
- [x] `app/(tabs)/index.tsx` - Updated home screen
- [x] `context/AuthContext.tsx` - Auth state management
- [x] `services/api.ts` - API service layer
- [x] `config/api.config.ts` - API configuration
- [x] `SETUP.md` - Detailed setup guide
- [x] `QUICKSTART.md` - Quick start guide
- [x] `PROJECT_SUMMARY.md` - Project overview
- [x] `UI_DESIGN.md` - UI design documentation

## Testing Checklist

### Registration Flow
- [ ] Open app
- [ ] Navigate to Register screen
- [ ] Fill in all fields:
  - [ ] Name: "Test User"
  - [ ] Email: "test@example.com"
  - [ ] Password: "password123"
  - [ ] Confirm Password: "password123"
- [ ] Tap "Sign Up"
- [ ] Check for success message
- [ ] Verify redirect to Login screen

### Login Flow
- [ ] On Login screen
- [ ] Enter credentials:
  - [ ] Email: "test@example.com"
  - [ ] Password: "password123"
- [ ] Tap "Sign In"
- [ ] Check for success message
- [ ] Verify redirect to Home screen
- [ ] Check home screen shows: "Welcome, Test User!"

### Profile Flow
- [ ] After login, tap "View Profile"
- [ ] Verify profile shows:
  - [ ] Avatar with initial "T"
  - [ ] Name: "Test User"
  - [ ] Email: "test@example.com"
  - [ ] User ID displayed
- [ ] Pull down to refresh
- [ ] Verify data refreshes

### Logout Flow
- [ ] On Profile screen
- [ ] Tap "Logout" button
- [ ] Confirm logout in dialog
- [ ] Verify redirect to Login screen
- [ ] Try accessing profile directly
- [ ] Verify redirect to Login (protected route)

### Error Handling
- [ ] Try login with wrong password
  - [ ] Should show error alert
- [ ] Try registration with existing email
  - [ ] Should show error message
- [ ] Try login with empty fields
  - [ ] Should show validation error
- [ ] Try register with non-matching passwords
  - [ ] Should show error message

### Navigation
- [ ] From Login → Register (link)
- [ ] From Register → Login (link)
- [ ] From Home → Profile (button)
- [ ] From Home → Login (button, if not authenticated)
- [ ] From Home → Register (button, if not authenticated)
- [ ] Back navigation works correctly

## Common Issues

### ❌ Issue: "Cannot connect to server"
**Solution:**
- Check backend is running
- Verify API URL in `config/api.config.ts`
- For Android: use `10.0.2.2` not `localhost`
- For physical device: use computer's IP

### ❌ Issue: "AsyncStorage not found"
**Already Fixed:** Package installed ✓

### ❌ Issue: "Navigation errors"
**Already Fixed:** Routes updated with proper types ✓

### ❌ Issue: "App crashes on startup"
**Solution:**
- Clear cache: `npx expo start -c`
- Reinstall dependencies: `rm -rf node_modules && npm install`

### ❌ Issue: "Token expired immediately"
**Solution:**
- Check system time is correct
- Verify backend JWT_SECRET matches

### ❌ Issue: "Profile doesn't load"
**Solution:**
- Check backend `/api/protected/profile` endpoint
- Verify JWT token is being sent
- Check backend logs for errors

## Performance Checklist

- [ ] App loads quickly (< 2 seconds)
- [ ] Screens transition smoothly
- [ ] Forms respond immediately
- [ ] No UI lag when typing
- [ ] Keyboard appears/dismisses smoothly
- [ ] Pull-to-refresh works smoothly
- [ ] No memory leaks (check console)

## Security Checklist

- [ ] Passwords are hidden (secureTextEntry)
- [ ] Tokens stored in AsyncStorage
- [ ] Tokens cleared on logout
- [ ] Backend uses HTTPS (production)
- [ ] Sensitive data not logged
- [ ] API responses properly handled

## Production Readiness

### Before Deployment:
- [ ] Update API_BASE_URL to production URL
- [ ] Remove console.log statements
- [ ] Test on multiple devices
- [ ] Test on iOS and Android
- [ ] Add error tracking (Sentry, etc.)
- [ ] Add analytics (if needed)
- [ ] Optimize images
- [ ] Test in release mode
- [ ] Update app.json with proper config
- [ ] Generate app icons
- [ ] Create splash screen

### Build Commands:
```bash
# Android
expo build:android

# iOS  
expo build:ios

# Or use EAS Build
eas build --platform android
eas build --platform ios
```

## Documentation Review

- [ ] Read `QUICKSTART.md` for quick setup
- [ ] Read `SETUP.md` for detailed instructions
- [ ] Read `PROJECT_SUMMARY.md` for overview
- [ ] Read `UI_DESIGN.md` for design specs

## Final Verification

- [ ] All screens load correctly
- [ ] All buttons work
- [ ] All navigation works
- [ ] All API calls succeed
- [ ] Error handling works
- [ ] Loading states appear
- [ ] App doesn't crash
- [ ] Tokens persist after app restart
- [ ] Logout clears tokens
- [ ] Protected routes redirect properly

## Next Steps

After verifying everything works:

1. **Test thoroughly** on your target devices
2. **Customize styling** to match your brand
3. **Add features** from enhancement list
4. **Deploy backend** to production server
5. **Update API URL** in config
6. **Build and publish** your app

---

## Quick Start (Summary)

```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Mobile
cd mobile
npm start
# Then press 'i' for iOS or 'a' for Android
```

**Test User:**
- Email: Create your own via register
- Password: Your chosen password

---

## 🎉 You're All Set!

Everything is configured and ready to go. Start the servers and test the app!

For issues, check:
1. Backend logs
2. Mobile console logs
3. Network tab in debugger
4. This checklist

Happy coding! 🚀
