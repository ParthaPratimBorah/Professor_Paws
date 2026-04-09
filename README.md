# Professor Paws 🦥

Professor Paws is a cozy, gamified productivity companion designed to help you stay focused, manage your tasks, and build healthy study habits. Study alongside your sloth companion, earn coins, and customize your experience!

## ✨ Features

- **Focus Timer**: A customizable Pomodoro-style timer for deep work and breaks.
- **Sloth Companion**: Your study buddy, Professor Paws! Its mood changes based on your productivity and hunger.
- **Task Management**: Organize your to-dos by subject and track your progress.
- **The Shop**: Earn coins through focus sessions and spend them on:
  - **Accessories**: Hats, glasses, and more for your sloth.
  - **Backgrounds**: Change your study environment.
  - **Food**: Keep Professor Paws happy and full.
- **Statistics & Streaks**: Visualize your weekly activity with charts and maintain a daily study streak.
- **Real-time Sync**: Powered by Firebase for secure authentication and instant data synchronization across devices.

## 📖 Usecase & Benefits

Professor Paws is designed for students, remote workers, and anyone struggling with digital distractions. It provides a structured environment for work using the Pomodoro technique, while adding a layer of emotional engagement through a virtual pet.

### How it Helps:
- **Combats Burnout**: Encourages regular breaks through the Pomodoro method.
- **Increases Motivation**: Gamification elements (coins, shop, streaks) provide immediate rewards for long-term effort.
- **Reduces Stress**: The cozy, low-pressure aesthetic and cute companion create a calming work environment.
- **Improves Organization**: Integrated task management keeps work focused and categorized.

## 📂 Project Structure

```text
src/
├── components/          # Reusable UI components
│   ├── views/           # Main page components (Home, Timer, Tasks, Shop, Profile)
│   ├── modals/          # Overlay dialogs (Signup, Settings, etc.)
│   └── SlothCharacter.ts # Core logic for rendering the sloth and accessories
├── lib/                 # Core library configurations (Firebase initialization)
├── services/            # Business logic and API interactions (Authentication)
├── types.ts             # TypeScript interfaces and types
├── constants.tsx        # Global constants and configuration values
└── App.tsx              # Main application entry point and routing logic
```

## 🚀 Tech Stack

- **Frontend**: React 18, Vite, TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Charts**: Recharts
- **Backend**: Firebase (Authentication & Firestore)

## 🛠️ Setup Instructions

### 1. Prerequisites
- Node.js (v18 or higher)
- A Firebase Project

### 2. Firebase Configuration
Create a `.env` file in the root directory and add your Firebase credentials (see `.env.example` for the template):

```env
VITE_FIREBASE_API_KEY=YOUR_API_KEY
VITE_FIREBASE_AUTH_DOMAIN=YOUR_PROJECT_ID.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET=YOUR_PROJECT_ID.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID
VITE_FIREBASE_APP_ID=YOUR_APP_ID
VITE_FIREBASE_MEASUREMENT_ID=YOUR_MEASUREMENT_ID
VITE_FIREBASE_FIRESTORE_DATABASE_ID=(default)
```

### 3. Firestore Security Rules
To ensure the app can save and retrieve data securely, publish the following rules in your Firebase Console (**Firestore Database > Rules**). 

> [!IMPORTANT]
> Replace `YOUR_ADMIN_EMAIL` with your actual email address to grant yourself admin privileges.

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    function isAuthenticated() {
      return request.auth != null;
    }

    function isOwner(userId) {
      return isAuthenticated() && request.auth.uid == userId;
    }

    function isAdmin() {
      return isAuthenticated() &&
        (get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin' ||
          (request.auth.token.email == "YOUR_ADMIN_EMAIL" && request.auth.token.email_verified == true));
    }

    function isValidUser(data) {
      return data.username is string && data.username.size() >= 3 && data.username.size() <= 20 &&
             data.slothName is string && data.slothName.size() > 0 && data.slothName.size() <= 50 &&
             (!('displayName' in data) || (data.displayName is string && data.displayName.size() <= 50)) &&
             (!('avatarColor' in data) || (data.avatarColor is string)) &&
             (!('coins' in data) || (data.coins is number)) &&
             (!('hunger' in data) || (data.hunger is number));
    }

    match /users/{uid} {
      allow read: if isOwner(uid) || isAdmin();
      allow create: if isOwner(uid) && isValidUser(request.resource.data);
      allow update: if isOwner(uid) && isValidUser(request.resource.data) && 
                      request.resource.data.username == resource.data.username;
      allow delete: if isAdmin();

      match /tasks/{taskId} {
        allow read: if isOwner(uid);
        allow create: if isOwner(uid);
        allow update: if isOwner(uid);
        allow delete: if isOwner(uid);
      }

      match /sessions/{sessionId} {
        allow read: if isOwner(uid);
        allow create: if isOwner(uid);
        allow update: if isOwner(uid);
        allow delete: if isOwner(uid);
      }
    }

    match /usernames/{username} {
      allow get: if true;
      allow create: if isAuthenticated() && request.resource.data.uid == request.auth.uid;
      allow update, delete: if false;
    }
  }
}
```

### 4. Running Locally
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🛠️ Troubleshooting

### "User Profile Not Found" or Login Issues
If you can log in but see a "User profile not found" error, it usually means the Firestore document for your user wasn't created (often due to missing Security Rules during signup).
- Ensure your **Security Rules** are published.
- Use the **"Repair Profile"** button on the login screen to automatically generate a default profile for your authenticated account.

## 📄 License
This project is for educational and personal productivity use.
