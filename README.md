# React Native Store Locator

![React Native](https://img.shields.io/badge/React_Native-0.73-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-007ACC?style=flat-square&logo=typescript)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2-764ABC?style=flat-square&logo=redux)
![Google Maps](https://img.shields.io/badge/Google_Maps-4285F4?style=flat-square&logo=googlemaps&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

> Cross-platform store locator app (iOS & Android) with real-time GPS, nearby store search, turn-by-turn directions, and custom map markers.

## Features

- **Real-time GPS** — device location via `@react-native-community/geolocation`
- **Google Maps** — interactive map with `react-native-maps`
- **Custom Markers** — branded store pins with info callouts
- **Nearby Search** — radius-based store filtering
- **Directions** — polyline route rendering to selected store
- **Store Detail Sheet** — bottom sheet with hours, contact, distance
- **Search Bar** — search stores by name or address
- **Redux Toolkit** — centralized map & store state
- **Offline Support** — cached store data when network unavailable
- **Accessibility** — full A11y labels on map elements

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React Native 0.73, TypeScript |
| Maps | react-native-maps, Google Maps SDK |
| Location | @react-native-community/geolocation |
| State | Redux Toolkit |
| Navigation | React Navigation 6 |
| UI | react-native-elements |

## Project Structure

```
src/
├── screens/
│   ├── MapScreen.tsx
│   └── StoreDetailScreen.tsx
├── components/
│   ├── StoreMarker.tsx
│   ├── StoreCard.tsx
│   ├── SearchBar.tsx
│   └── DirectionsPolyline.tsx
├── store/
│   ├── index.ts
│   └── slices/
│       ├── mapSlice.ts
│       └── storeSlice.ts
├── services/
│   ├── locationService.ts
│   └── mapsService.ts
├── hooks/
│   ├── useLocation.ts
│   └── useNearbyStores.ts
└── types/
    └── store.ts
```

## Getting Started

```bash
npm install
npx pod-install          # iOS only
npx react-native run-ios
npx react-native run-android
```

> Add your `GOOGLE_MAPS_API_KEY` in `android/app/src/main/AndroidManifest.xml` and `ios/StoreLocator/AppDelegate.mm`.

## License

MIT © [Rahul Karnavathula](https://github.com/rahulkannavathula)
