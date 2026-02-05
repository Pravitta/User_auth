# Complete Architecture Explanation

## 📱 What This App Does

A React Native mobile app with:
- **User Authentication** (Email/Password login)
- **Role-Based Access Control** (Admin vs Regular User)
- **Firebase Backend** (Authentication + Firestore for roles)

---

## 🏗️ Project Structure

```
mobile-app/
├── App.js                          # Main entry point
├── src/
│   ├── firebase/
│   │   ├── firebaseConfig.js       # Firebase credentials (YOU FILL THIS)
│   │   └── firebase.js             # Firebase initialization
│   ├── auth/
│   │   └── AuthContext.js          # Authentication state management
│   ├── navigation/
│   │   └── AppNavigator.js         # Screen routing logic
│   └── screens/
│       ├── LoadingScreen.js         # Loading spinner
│       ├── LoginScreen.js          # Login UI
│       ├── AdminHomeScreen.js      # Admin dashboard
│       └── UserHomeScreen.js       # Regular user dashboard
```

---

## 📄 File-by-File Explanation

### 1. `App.js` - Application Entry Point
**Purpose:** Wraps the entire app with authentication context and navigation.

**What it does:**
- Provides `AuthProvider` to all child components (makes auth state available everywhere)
- Renders `AppNavigator` which handles screen routing
- Sets status bar style

**Key Code:**
```javascript
<AuthProvider>          // Makes auth state available
  <AppNavigator />      // Handles which screen to show
</AuthProvider>
```

---

### 2. `src/firebase/firebaseConfig.js` - Firebase Credentials
**Purpose:** Stores your Firebase project configuration.

**What it does:**
- Contains API keys and project identifiers
- These values connect your app to your Firebase project
- **YOU MUST FILL THIS** with values from Firebase Console

**Values Explained:**
- `apiKey`: Public API key (safe to expose in client apps)
- `authDomain`: Domain for Firebase Authentication
- `projectId`: Your Firebase project ID
- `storageBucket`: Cloud Storage bucket name
- `messagingSenderId`: For push notifications (if used)
- `appId`: Unique app identifier

---

### 3. `src/firebase/firebase.js` - Firebase Initialization
**Purpose:** Initializes Firebase services and exports them.

**What it does:**
- Initializes Firebase app (only once, even if imported multiple times)
- Exports `auth` object (for login/logout)
- Exports `db` object (for Firestore database access)

**Key Code:**
```javascript
const app = initializeApp(firebaseConfig);  // Connect to Firebase
export const auth = getAuth(app);          // Authentication service
export const db = getFirestore(app);       // Database service
```

---

### 4. `src/auth/AuthContext.js` - Authentication State Manager
**Purpose:** Manages user authentication state and role throughout the app.

**What it does:**
- Tracks if user is logged in (`user` state)
- Tracks user's role (`role` state: "admin" or "user")
- Provides `login()` and `logout()` functions
- Automatically fetches user role from Firestore when user logs in
- Listens for auth state changes (auto-logout if session expires)

**How Role Fetching Works:**
1. User logs in → Firebase Auth returns user object with `uid`
2. App reads Firestore document: `users/{uid}`
3. Gets `role` field from that document
4. Stores role in context for navigation

**Key Functions:**
- `login(email, password)`: Signs user in with Firebase Auth
- `logout()`: Signs user out
- `fetchUserRole(uid)`: Reads role from Firestore

**State Variables:**
- `initializing`: true while checking if user is logged in
- `user`: Firebase user object (null if not logged in)
- `role`: "admin" or "user" (null if not logged in)

---

### 5. `src/navigation/AppNavigator.js` - Screen Router
**Purpose:** Decides which screen to show based on auth state and role.

**What it does:**
- Shows `LoadingScreen` while checking auth state
- Shows `LoginScreen` if user is NOT logged in
- Shows `AdminHomeScreen` if user is logged in AND role is "admin"
- Shows `UserHomeScreen` if user is logged in AND role is NOT "admin"

**Navigation Flow:**
```
App Starts
    ↓
LoadingScreen (checking auth...)
    ↓
    ├─→ Not Logged In → LoginScreen
    │
    └─→ Logged In
           ↓
           ├─→ role === "admin" → AdminHomeScreen
           │
           └─→ role !== "admin" → UserHomeScreen
```

**Key Logic:**
```javascript
if (initializing) return <LoadingScreen />;
if (!user) return <LoginScreen />;
if (role === "admin") return <AdminHomeScreen />;
return <UserHomeScreen />;
```

---

### 6. `src/screens/LoadingScreen.js` - Loading Indicator
**Purpose:** Shows a spinner while the app checks authentication status.

**What it does:**
- Displays a loading spinner
- Shown during initial app load while Firebase checks if user is already logged in

---

### 7. `src/screens/LoginScreen.js` - Login UI
**Purpose:** User interface for logging in.

**What it does:**
- Displays email and password input fields
- Validates input (email length > 3, password length >= 6)
- Calls `login()` from AuthContext when form is submitted
- Shows error alerts if login fails
- Disables button while submitting

**Features:**
- Dark theme UI
- Keyboard-aware (moves up on iOS when keyboard appears)
- Password field is hidden (secureTextEntry)
- Shows loading state ("Signing in...")

**Validation:**
- Email must be at least 4 characters
- Password must be at least 6 characters
- Button disabled if validation fails or already submitting

---

### 8. `src/screens/AdminHomeScreen.js` - Admin Dashboard
**Purpose:** Screen shown to users with "admin" role.

**What it does:**
- Displays user email and role
- Provides logout button
- **You can add admin-only features here** (user management, analytics, etc.)

---

### 9. `src/screens/UserHomeScreen.js` - Regular User Dashboard
**Purpose:** Screen shown to regular users (non-admin).

**What it does:**
- Displays user email and role
- Provides logout button
- **You can add regular user features here** (profile, content, etc.)

---

## 🔄 How Everything Works Together

### App Startup Flow:
1. **App.js** renders → Wraps app in `AuthProvider`
2. **AuthContext** initializes → Checks Firebase Auth state
3. **AppNavigator** checks auth state:
   - If `initializing` → Show `LoadingScreen`
   - If `user === null` → Show `LoginScreen`
   - If `user` exists → Check `role`:
     - `role === "admin"` → Show `AdminHomeScreen`
     - Otherwise → Show `UserHomeScreen`

### Login Flow:
1. User enters email/password in `LoginScreen`
2. Clicks "Sign in" → Calls `AuthContext.login()`
3. Firebase Auth authenticates user
4. `AuthContext` fetches role from Firestore (`users/{uid}`)
5. `AppNavigator` detects user is logged in → Routes to appropriate home screen

### Role Fetching:
- When user logs in, Firebase returns a `uid` (unique user ID)
- App reads Firestore document: `users/{uid}`
- Gets `role` field (should be "admin" or "user")
- Stores in context for navigation decisions

---

## 🔐 Security Notes

### Current Implementation:
- **UI-Level Security**: App routes based on role (can be bypassed by modifying code)
- **Firestore Security**: Not yet implemented (anyone can read/write)

### For Production, You Should:
1. **Add Firestore Security Rules** to prevent unauthorized access
2. **Use Cloud Functions** to set user roles (don't let users set their own role)
3. **Validate roles server-side** for sensitive operations

---

## 📦 Dependencies Used

- `expo`: React Native framework
- `firebase`: Firebase SDK (Auth + Firestore)
- `@react-navigation/native`: Navigation library
- `@react-navigation/native-stack`: Stack navigator
- `react-native-screens`: Native screen components
- `react-native-safe-area-context`: Safe area handling

---

## 🚀 Next Steps

1. **Fill Firebase Config**: Add your Firebase credentials to `firebaseConfig.js`
2. **Enable Authentication**: Enable Email/Password in Firebase Console
3. **Create Firestore Database**: Set up Firestore in test mode
4. **Create Test Users**: Add users in Firebase Console → Authentication
5. **Set User Roles**: Create `users/{uid}` documents in Firestore with `role` field
6. **Run App**: `npm start` → Scan QR code with Expo Go app

---

## 🐛 Troubleshooting

**"Firebase: Error (auth/invalid-api-key)"**
- Check that you copied all config values correctly
- Make sure there are no extra spaces or quotes

**"User role not found"**
- Make sure you created a document at `users/{uid}` in Firestore
- Document must have a `role` field (string)

**"Navigation error"**
- Make sure all dependencies are installed: `npm install`
- Try clearing cache: `npx expo start -c`
