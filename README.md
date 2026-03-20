# Metal Prices App

A React Native mobile application that displays live prices of precious metals (Gold, Silver, Platinum, Palladium) and mimic a real-world financial product experience.

## Features
- **Live Spot Prices**: View current spot prices for precious metals on the Home Screen.
- **Independent Loading states**: Data for each metal is fetched independently with separate loaders.
- **Detailed View**: Tap on any metal to view in-depth details like previous open/close prices and timestamps.
- **Error Handling**: Graceful error handling UI with "Retry" mechanisms for failed API fetches.

## Tech Stack
- React Native (Expo)
- React Navigation (`@react-navigation/native-stack`)

## 🚀 How to Create and Run This Project from Scratch

If you want to build or run this project on your own machine, follow these steps exactly:

### 1. Prerequisites
- **Node.js**: [Download and install](https://nodejs.org/)
- **Expo Go**: Install the app on your physical iOS or Android phone.
- **Git**: [Download and install](https://git-scm.com/)

### 2. Scaffold the Expo App
To create the base React Native application from scratch, run:
```bash
npx create-expo-app MetalPricesApp
cd MetalPricesApp
```

### 3. Install Required Dependencies
This project uses **React Navigation** for moving between screens. You need to install the core navigation libraries and their peer dependencies:
```bash
# Core navigation library
npm install @react-navigation/native

# Stack Navigator
npm install @react-navigation/native-stack

# React Native peer dependencies required by React Navigation
npm install react-native-screens react-native-safe-area-context
```

### 4. Configure App Entry
By default, recent Expo versions try to use "Expo Router" which conflicts with standard React Navigation. To fix this:
1. Open `package.json` and change the `"main"` property to: `"main": "expo/AppEntry.js"`
2. Delete the automatically generated `app/` folder (and default `components/`, `constants/`, etc. as they are not needed).

### 5. Running the App
Once the code is pulled or created, run the Expo development server:
```bash
npx expo start --clear
```

When the terminal displays a **QR Code**:
- **Android**: Open the **Expo Go** app on your phone and scan the QR code.
- **iOS**: Open the native **Camera** app and scan the QR code.

---

## 📁 Folder Structure
- `App.js` - Root navigation setup and stack configurations.
- `src/screens/HomeScreen.js` - Main landing view showing the list of metals.
- `src/screens/DetailsScreen.js` - Detailed view of a specific metal.
- `src/components/MetalCard.js` - Independent UI tile that handles its own isolated loader.
- `src/services/api.js` - Mock API service simulating backend fetching and latency.
