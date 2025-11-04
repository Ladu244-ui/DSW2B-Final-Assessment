# DSW2B Final Assessment - Hotel Booking Mobile Application

A full-featured React Native hotel booking application built with Expo, featuring Firebase authentication, Firestore database integration, and third-party API services.

---

## 📱 Project Overview

This mobile application allows users to:
- Browse and search hotels
- View detailed hotel information with reviews and ratings
- Book hotel rooms with date selection
- Manage bookings and profile
- View deals from external APIs
- Access weather information for locations

---

## 🏗️ Tech Stack

- **Framework**: React Native with Expo (~54.0.12)
- **Navigation**: React Navigation 6.x (Stack & Bottom Tabs)
- **Backend**: Firebase (Authentication & Cloud Firestore)
- **State Management**: React Hooks & Context API
- **Storage**: AsyncStorage for local persistence
- **APIs**: 
  - Fake Store API (for deals/products)
  - OpenWeatherMap API (for weather data)
- **UI Components**: Custom components with React Native core

---

## 📂 Project Structure

```
Question1/
├── App.js                      # Main app entry point
├── index.js                    # Root index file
├── firebaseConfig.js           # Firebase initialization
├── app.json                    # Expo configuration
├── .env                        # Environment variables (not committed)
│
├── assets/                     # Images and static assets
│   └── images/
│
├── components/                 # Reusable UI components
│
├── context/                    # React Context providers
│   └── BookingContext.js       # Booking state management
│
├── navigation/                 # Navigation configuration
│   └── AppNavigator.js         # Main navigation logic
│
├── screens/                    # All screen components
│   ├── auth/                   # Authentication screens
│   │   ├── SignInScreen.js
│   │   ├── SignUpScreen.js
│   │   └── ForgotPasswordScreen.js
│   ├── main/                   # Main app screens
│   │   ├── ExploreScreen.js
│   │   ├── HotelDetailsScreen.js
│   │   ├── BookingScreen.js
│   │   ├── ProfileScreen.js
│   │   ├── DealsScreen.js
│   │   └── BookingConfirmationScreen.js
│   ├── modals/                 # Modal screens
│   │   └── AddReviewModal.js
│   └── onboarding/             # Onboarding screens
│       ├── OnboardingScreen1.js
│       ├── OnboardingScreen2.js
│       └── OnboardingScreen3.js
│
└── utils/                      # Utility functions
    ├── api.js                  # API service functions
    ├── storage.js              # AsyncStorage helpers
    ├── validation.js           # Form validation
    └── onboardingHelper.js     # Onboarding flow helpers
```

---

## 🔧 Prerequisites

Before running this project, ensure you have the following installed:

1. **Node.js** (v18 or higher)
   - Download from: https://nodejs.org/

2. **pnpm** (Package Manager)
   ```bash
   npm install -g pnpm
   ```

3. **Expo CLI** (Optional but recommended)
   ```bash
   npm install -g expo-cli
   ```

4. **Expo Go App** on your mobile device
   - iOS: Download from App Store
   - Android: Download from Google Play Store

5. **Firebase Project** (Already configured)
   - Project ID: `dsw2b-final-assessment`
   - Authentication and Firestore enabled

---

## 📥 Installation & Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/Ladu244-ui/DSW2B-Final-Assessment.git
cd DSW2B-Final-Assessment/Question1
```

### Step 2: Install Dependencies

```bash
pnpm install
```

### Step 3: Environment Configuration

The `.env` file is already configured with Firebase credentials:

```env
# Firebase Configuration (Already Set Up)
FIREBASE_API_KEY=AIzaSyCWs0P8COpPF_UgT39PhlF4GqhdtaYntAQ
FIREBASE_AUTH_DOMAIN=dsw2b-final-assessment.firebaseapp.com
FIREBASE_PROJECT_ID=dsw2b-final-assessment
FIREBASE_STORAGE_BUCKET=dsw2b-final-assessment.firebasestorage.app
FIREBASE_MESSAGING_SENDER_ID=608114230944
FIREBASE_APP_ID=1:608114230944:web:12adc5b69823092d64abc5
FIREBASE_MEASUREMENT_ID=G-5KG6PYD34V

# OpenWeatherMap API (Optional - Weather Feature)
OPENWEATHER_API_KEY=YOUR_API_KEY_HERE
```

**Note**: Weather API key is optional. If not provided, weather features will use fallback data.

### Step 4: Verify Firebase Configuration

The app is pre-configured with Firebase. No additional setup needed unless you want to use your own Firebase project.

**Firestore Collections** (Already created):
- `users` - User profiles
- `bookings` - Hotel bookings
- `reviews` - Hotel reviews

**Firestore Security Rules** (Recommended):
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Bookings collection
    match /bookings/{bookingId} {
      allow create: if request.auth != null;
      allow read, update, delete: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
    
    // Reviews collection
    match /reviews/{reviewId} {
      allow read: if true;
      allow create, update, delete: if request.auth != null;
    }
  }
}
```

---

## 🚀 Running the Application

### Method 1: Expo Go (Recommended for Testing)

1. **Start the development server:**
   ```bash
   pnpm start
   ```
   Or:
   ```bash
   expo start
   ```

2. **Scan the QR code:**
   - **iOS**: Open Camera app and scan the QR code
   - **Android**: Open Expo Go app and scan the QR code

3. **Alternative platform-specific commands:**
   ```bash
   pnpm android    # Run on Android emulator/device
   pnpm ios        # Run on iOS simulator (macOS only)
   pnpm web        # Run in web browser
   ```

### Method 2: Android Emulator

1. **Install Android Studio** and set up an emulator
2. **Start the emulator**
3. **Run:**
   ```bash
   pnpm android
   ```

### Method 3: iOS Simulator (macOS only)

1. **Install Xcode** from Mac App Store
2. **Run:**
   ```bash
   pnpm ios
   ```

---

## 🎯 Features & Implementation Status

### ✅ **Question 1: UI Implementation (60 marks)**

#### A1. Onboarding Screens (10 marks) - **COMPLETE**
- ✅ 3 onboarding screens with background images
- ✅ "Get Started" button on final screen
- ✅ Shown only once after signup
- ✅ AsyncStorage for persistence

**Files**: `OnboardingScreen1.js`, `OnboardingScreen2.js`, `OnboardingScreen3.js`

#### A2. Authentication Screens (15 marks) - **COMPLETE**
- ✅ Sign In screen with email/password
- ✅ Sign Up screen with validation
- ✅ Forgot Password screen
- ✅ Social login UI (Google/Apple buttons - UI only)
- ✅ Form validation and error handling

**Files**: `SignInScreen.js`, `SignUpScreen.js`, `ForgotPasswordScreen.js`

#### A3. Main Screens (25 marks) - **COMPLETE**
- ✅ Explore Screen (hotel listings)
- ✅ Hotel Details Screen (reviews, ratings, amenities)
- ✅ Booking Screen (date selection, guest count)
- ✅ My Bookings Screen (booking list)
- ✅ Profile Screen (user info, bookings)
- ✅ Deals Screen (third-party API data)

**Files**: `ExploreScreen.js`, `HotelDetailsScreen.js`, `BookingScreen.js`, `ProfileScreen.js`, `DealsScreen.js`

#### A4. Navigation (10 marks) - **COMPLETE**
- ✅ Stack Navigator for auth flow
- ✅ Bottom Tab Navigator (5 tabs)
- ✅ Nested navigation
- ✅ Auth state-based navigation

**Files**: `AppNavigator.js`

---

### ✅ **Question 2: Firebase & API Integration (40 marks)**

#### B1. Firebase Configuration (10 marks) - **9/10 COMPLETE**
- ✅ Firebase project initialized
- ✅ Environment variables configured
- ✅ Firestore collections created
- ✅ SDK properly integrated

**Files**: `firebaseConfig.js`, `app.json`, `.env`

#### B2. Firebase Authentication (10 marks) - **10/10 COMPLETE**
- ✅ Email/Password sign up with Firestore profile creation
- ✅ Sign in with error handling
- ✅ Password reset functionality
- ✅ Auth state listener (onAuthStateChanged)
- ✅ Session persistence
- ✅ Protected routes and content

**Files**: All auth screens + `AppNavigator.js`

#### B3. Data Storage (10 marks) - **8/10 COMPLETE**
- ✅ User profiles stored in Firestore
- ✅ Bookings saved to Firestore
- ✅ Reviews saved to Firestore
- ✅ Profile updates
- ✅ Real-time data fetching
- ⏳ Firestore composite index (currently building)

**Files**: `SignUpScreen.js`, `BookingScreen.js`, `HotelDetailsScreen.js`, `ProfileScreen.js`

#### B4. Third-Party API Integration (10 marks) - **7/10 COMPLETE**
- ✅ Fake Store API integrated (deals/products)
- ✅ Error handling and loading states
- ⚠️ OpenWeatherMap API (structure ready, needs API key)

**Files**: `utils/api.js`, `DealsScreen.js`

---

## 🧪 Testing the Application

### Test User Flow:

1. **First Launch**:
   - App shows "Sign In" screen
   - Click "Sign Up" to create account

2. **Sign Up**:
   - Enter: Name, Email, Password
   - Click "Sign Up"
   - Console logs show: "✅ User profile saved to Firestore"

3. **Onboarding** (New users only):
   - View 3 onboarding screens
   - Click "Get Started" on final screen
   - Automatically navigates to Explore screen

4. **Browse Hotels**:
   - View hotel listings on Explore screen
   - Click any hotel to view details
   - See reviews, ratings, amenities

5. **Book a Hotel**:
   - Click "Book Now" on hotel details
   - Select check-in/check-out dates
   - Enter guest count
   - Click "Confirm Booking"
   - Console logs show: "✅ Booking saved successfully"

6. **View Bookings**:
   - Navigate to "My Bookings" tab
   - See all your bookings from Firestore
   - Console logs show: "📋 Found X bookings"

7. **View Profile**:
   - Navigate to "Profile" tab
   - See user info and booking summary
   - Update profile if needed

8. **View Deals**:
   - Navigate to "Deals" tab
   - See products from Fake Store API

9. **Sign Out & Sign In**:
   - Sign out from Profile screen
   - Sign in again - no onboarding shown
   - All bookings and data persist

---
