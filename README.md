# Karafs Habits

A small **habit tracking** mobile app built with **Expo + React Native + TypeScript**, inspired by the Karafs health app.

Users can:

- Add preset and custom health habits (e.g. drinking water, meditation, exercise)
- Optionally set numeric targets (e.g. 30 minutes, 8 cups)
- Mark habits as **Done / Not done / Partial** each day
- See:
  - Today’s completion percentage
  - Number of completed habits today
  - Per-habit streak (consecutive days)
  - A simple 7-day progress chart
- Use the app either as:
  - **User mode**: full features (add / edit / delete / track)
  - **Guest mode**: read-only dashboard view

---

## Tech Stack

- Expo (React Native)
- TypeScript
- Zustand (state management)
- AsyncStorage (local persistence)
- NativeWind (Tailwind-style styling)
- react-native-svg (simple charts)

---

## 🚀 How to Run

### 1. Install dependencies

npm install

### Start the development server

npm start

### Run directly on Android

npm run android

### Tests

npm test
