# TripSync - Travel Planning Mobile App

A modern, production-ready React Native travel planning application built with Expo.

## Features

- **Authentication**: Signup/Login with form validation and persistent sessions
- **Home Screen**: Browse travel destinations with search and filters
- **Destination Details**: View detailed information, add to wishlist, and book trips
- **Wishlist**: Save and manage favorite destinations
- **Trip Planner**: Create trips and add destinations
- **Booking Flow**: Simulated booking confirmation
- **Bottom Tab Navigation**: Easy navigation between main sections

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on your device:
- **iOS**: Press `i` or scan QR code with Camera app
- **Android**: Press `a` or scan QR code with Expo Go app
- **Web**: Press `w`

## Project Structure

```
TripSync/
├── src/
│   ├── components/       # Reusable components
│   ├── screens/          # Screen components
│   ├── navigation/       # Navigation configuration
│   ├── context/          # State management
│   ├── data/            # Mock data
│   └── utils/           # Utility functions
├── App.js               # Entry point
└── package.json         # Dependencies
```

## Technologies

- React Native with Expo
- React Navigation (Stack & Bottom Tabs)
- React Context API for state management
- AsyncStorage for local persistence
- Modern UI with custom styling

## Ready to Run

The app is fully configured and ready to run locally. Just install dependencies and start!
