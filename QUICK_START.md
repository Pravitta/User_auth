# 🚀 Quick Start Guide - Enterprise React Native App

## Prerequisites
- Node.js 18+ installed
- Expo CLI (or use npx)
- Firebase project created
- Expo Go app on your phone (for testing)

## Installation

```bash
cd mobile-app
npm install
```

## Firebase Setup

1. **Get Firebase Config**:
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Select your project → Project Settings → Your apps → Web app
   - Copy the config values

2. **Update Config File**:
   - Open `src/firebase/firebaseConfig.js`
   - Replace placeholder values with your Firebase config

3. **Enable Authentication**:
   - Firebase Console → Authentication → Sign-in method
   - Enable "Email/Password"

4. **Create Firestore Database**:
   - Firebase Console → Firestore Database → Create database
   - Start in test mode (for development)

5. **Set User Roles**:
   - Create collection: `users`
   - Add document with ID = user's Firebase UID
   - Add field: `role: "admin"` or `role: "user"`

## Run the App

```bash
npm start
```

Then:
- Press `a` for Android emulator
- Press `i` for iOS simulator
- Scan QR code with Expo Go app

## Features

✅ **Ultra-Modern UI**: Beautiful dark theme with gradients
✅ **Smooth Animations**: 60fps animations using Reanimated
✅ **ZOD Validation**: Type-safe form validation
✅ **Custom Error Messages**: User-friendly error handling
✅ **Role-Based Access**: Admin vs User screens
✅ **Icons**: Comprehensive icon set
✅ **Responsive**: Works on all screen sizes

## Project Structure

```
mobile-app/
├── src/
│   ├── components/     # Reusable UI components
│   ├── screens/        # Screen components
│   ├── navigation/     # Navigation setup
│   ├── auth/           # Authentication
│   ├── firebase/       # Firebase config
│   ├── theme/          # Design system
│   └── utils/          # Utilities
├── App.js              # Entry point
└── babel.config.js     # Babel config (includes Reanimated plugin)
```

## Key Files

- `src/screens/LoginScreen.js` - Beautiful login UI
- `src/components/Button.js` - Animated button component
- `src/components/Input.js` - Floating label input
- `src/utils/validation.js` - ZOD schemas
- `src/utils/errorHandler.js` - Custom error messages
- `src/theme/` - Design system

## Testing

1. **Create Test User**:
   - Firebase Console → Authentication → Add user
   - Email: `admin@test.com`
   - Password: `Test1234!`

2. **Set Admin Role**:
   - Firestore → `users` collection
   - Document ID: (user's UID from Authentication)
   - Field: `role: "admin"`

3. **Login**:
   - Use the credentials above
   - Should see Admin dashboard

## Troubleshooting

**"Reanimated not working"**:
- Clear cache: `npx expo start -c`
- Restart Metro bundler

**"Firebase errors"**:
- Check `firebaseConfig.js` has correct values
- Verify Authentication is enabled
- Check Firestore is created

**"Validation errors"**:
- Email must be valid format
- Password required for login (8+ chars for signup)

## Next Steps

- Add more screens (Profile, Settings, etc.)
- Implement signup flow
- Add forgot password
- Enhance admin features
- Add push notifications

---

**Built with ❤️ using React Native + Expo + Firebase**
