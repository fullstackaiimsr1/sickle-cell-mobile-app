# Sickle Cell Mobile App

A simple React Native (Expo) mobile app for **Sickle Cell Disease (SCD)** assessment and severity scoring.

## App Flow

1. **Register / Login** — Authenticate to access the app (session stays logged in until you click Logout).
2. **Choose Scoring Model** — Select **SCD-10** or **SCD-20**.
3. **Patient Demography Form** — Fill in patient details and clinical presentation.
4. **Scoring Questionnaire** — Complete all parameters in `scd10-scoring` or `scd20-scoring` based on your selection.
5. **Final SCD Score** — View the total score, severity status, and description.

## Severity Score Guide

| Score     | Status          |
| :-----    | :-----          |
| `<= 30`   | **MILD**        |
| `<= 45`   | **MODERATE**    |
| `<= 60`   | **SEVERE**      |
| `> 60`    | **VERY SEVERE** |

## Getting Started

1. **Install packages:**
   ```bash
   npm i
   ```

2. **Start the app (clear cache):**
   ```bash
   npx expo -c
   ```

## Run on Android Emulator

1. Install **Android Studio** → **SDK Manager** and install:
   - Android SDK Platform
   - Android SDK Platform-Tools
   - Android Emulator
2. Open **Device Manager**, create a virtual device (e.g., Pixel), and start it.
3. Run `npx expo -c` in your terminal and press **`a`**.

## Run on Phone (Expo Go)

1. Install **Expo Go** from the Play Store or App Store.
2. Connect your phone and computer to the same Wi-Fi.
3. Run `npx expo -c` and scan the QR code.

## Build Commands

```bash
# Install EAS CLI and login (one time)
npm i -g eas-cli
eas login

# Build Android APK (preview)
eas build --platform android --profile preview

# Build Android Production (AAB)
eas build --platform android --profile production

# Build iOS
eas build --platform ios
```

For a local Android build:
```bash
npx expo run:android
```