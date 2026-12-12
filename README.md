# SafeHer

Minimal women-safety starter project with a web app and Android/iOS app.

## Included in this first implementation
- Responsive dashboard for web and mobile
- SOS confirmation flow (demo only; does NOT contact anyone)
- Add/remove trusted contacts (saved locally on each device)
- Current-location lookup with permission
- India emergency helpline quick reference (112)

## Important safety note
This starter is a UI prototype. The SOS button only displays a local demo confirmation. It does not send SMS, call emergency services, notify contacts, or continuously track location. Do not rely on it during an emergency. For a real emergency in India, call 112 directly.

## Requirements
- Node.js LTS (install from https://nodejs.org/)
- VS Code (https://code.visualstudio.com/)
- For mobile: Expo Go app on your Android/iPhone
- For Android emulator: Android Studio (optional)

## 1. Open the project
Extract the ZIP, open the `SafeHer` folder in VS Code.

## 2. Run the website
Open VS Code Terminal (Terminal > New Terminal), then:

```bash
cd web
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## 3. Run the mobile app
Open a second terminal:

```bash
cd mobile
npm install
npx expo start
```

Install Expo Go on your phone and scan the QR code. Your computer and phone should be on the same Wi-Fi network. If the QR does not connect, run `npx expo start --tunnel`.

## 4. First test
- Add a trusted contact.
- Tap SOS and confirm the demo alert.
- Tap Share my location and allow location permission.
- Test the helpline shortcut. It opens the device dialer; verify before placing a call.

## Project structure
```text
SafeHer/
  web/       React + Vite website
  mobile/    Expo React Native app
```

## Next development milestone
Connect a secure backend, real user authentication, verified emergency-contact notification, consent-based location sharing, audit logs, and end-to-end tests. Never store passwords or sensitive location history in local storage.
