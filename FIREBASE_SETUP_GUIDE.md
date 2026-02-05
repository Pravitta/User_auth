# Firebase Setup Guide - Where to Get Your API Keys

## Step-by-Step Instructions to Get Firebase Config Values

### 1. Go to Firebase Console
- Visit: https://console.firebase.google.com/
- Sign in with your Google account

### 2. Create a New Project (if you haven't already)
- Click "Add project" or select your existing project
- Enter project name (e.g., "user-auth-app")
- Follow the setup wizard

### 3. Add a Web App to Your Project
- In your Firebase project dashboard, click the **Web icon** (`</>`) or "Add app" → "Web"
- Register your app with a nickname (e.g., "Mobile App")
- **DO NOT** check "Also set up Firebase Hosting" (not needed for React Native)
- Click "Register app"

### 4. Copy Your Firebase Config
After registering, Firebase will show you a code snippet like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123def456"
};
```

### 5. Paste Values into `src/firebase/firebaseConfig.js`
Open `mobile-app/src/firebase/firebaseConfig.js` and replace the placeholder values:

```javascript
export const firebaseConfig = {
  apiKey: "PASTE_YOUR_API_KEY_HERE",
  authDomain: "PASTE_YOUR_AUTH_DOMAIN_HERE",
  projectId: "PASTE_YOUR_PROJECT_ID_HERE",
  storageBucket: "PASTE_YOUR_STORAGE_BUCKET_HERE",
  messagingSenderId: "PASTE_YOUR_SENDER_ID_HERE",
  appId: "PASTE_YOUR_APP_ID_HERE",
};
```

### 6. Enable Authentication
- In Firebase Console, go to **Authentication** → **Sign-in method**
- Click on **Email/Password**
- Toggle **Enable** to ON
- Click **Save**

### 7. Create Firestore Database
- Go to **Firestore Database** → **Create database**
- Choose **Start in test mode** (for development)
- Select a location (choose closest to your users)
- Click **Enable**

### 8. Create User Roles in Firestore
After a user signs up/logs in, create a document in Firestore:

**Collection:** `users`  
**Document ID:** (the user's Firebase UID - found in Authentication → Users)  
**Fields:**
- `role` (string): `"admin"` or `"user"`

**Example:**
```
Collection: users
Document ID: abc123xyz789
Fields:
  role: "admin"
```

---

## Alternative: Get Config Later
If you need to find your config again:
- Firebase Console → Project Settings (gear icon)
- Scroll down to "Your apps"
- Click on your Web app
- Copy the config values
