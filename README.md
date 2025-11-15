
# SWIFFT Mobile (Expo React Native)

Cross-platform iOS/Android app for SWIFFT Group LLC (rides, bookings, fleet, driver dashboard).

## Getting Started

1. Install dependencies:
   ```bash
   npm install -g expo-cli
   npm install
   ```

2. Configure API base URL (optional):
   - Set `EXPO_PUBLIC_API_URL` in a `.env` file or your shell.

3. Run:
   ```bash
   npm run start
   ```

4. Open in iOS Simulator / Android Emulator or the Expo Go app.

## Tech
- Expo (React Native)
- React Navigation (Native Stack)
- NativeWind (Tailwind-in-RN)
- React Query & Axios (API)
- react-native-maps (placeholder)

## Next Steps
- Wire up auth to FastAPI JWT endpoints.
- Replace placeholders with real API calls.
- Add push notifications for ride status updates.
- Add maps, geocoding/autocomplete, live driver location via websockets.
