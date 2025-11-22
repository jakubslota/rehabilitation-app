# Rehabilitation App

Mobile application built with **React Native (Expo, TypeScript)** designed to support patients during physical rehabilitation.  
The app focuses on presenting rehabilitation exercises in a clear way and helping the user systematically go through their training plan.

> The project is part of my portfolio and was created as a practical example of a mobile app in the healthcare/rehabilitation domain.

---

## Features (high level)

- **Home screen** with entry point to the main parts of the app
- **Exercise views** displaying rehabilitation exercises with descriptive content and visual assets
- **Basic navigation** between screens implemented with React Native / React Navigation patterns
- Data stored in **Firebase** (Backend-as-a-Service) – e.g. exercises and related content
- Separation of UI components, logic and configuration into dedicated modules (API layer, hooks, context, enums, types, etc.)
- Android build available as an `.apk` file in the repository (`RehabApp.apk`)

> Note: The exact feature set can be extended further – this project is focused mainly on demonstrating mobile app structure, navigation and TypeScript usage in React Native.

---

## Tech stack

- **React Native** (Expo)
- **TypeScript**
- **React** functional components and hooks
- **Firebase** – used as database / backend-as-a-service
- Modular structure based on **Atomic Design**:
  - Atoms, molecules and organisms represented as reusable UI components
  - Templates and pages implemented in the `pages/` and `ui/` layers
- Additional project structure:
  - `api/` – functions for communicating with backend / data layer
  - `assets/` – images, icons and other static assets
  - `config/` & `constants/` – configuration values and app constants
  - `context/` – React context for shared state
  - `hooks/` – custom hooks encapsulating reusable logic
  - `types/` & `enums/` – TypeScript typings and enums used across the app

---

## Frontend architecture – Atomic Design

The UI of the application follows the **Atomic Design** methodology:

- **Atoms** – the smallest building blocks, such as buttons, icons, text elements or input fields.
- **Molecules** – small combinations of atoms, e.g. cards showing a single exercise, list items, simple form sections.
- **Organisms** – more complex UI sections composed of multiple molecules and atoms, such as exercise lists, headers or panels displayed on a screen.
- **Templates** – layout structures describing how organisms are arranged on a screen.
- **Pages** – concrete implementations of templates with actual data, represented mainly in the `pages/` directory.

This approach helps keep the UI consistent, easier to test and simpler to evolve as the app grows.

---

## Repository structure

```text
rehabilitation-app/
  api/           # API helpers / data access (e.g. Firebase)
  assets/        # Images, icons and other static resources
  components/    # Reusable building blocks (atoms, molecules, organisms)
  config/        # Configuration files
  constants/     # Constants used across the app
  context/       # React context providers
  enums/         # Enums for domain / UI logic
  helpers/       # Utility functions
  hooks/         # Custom React hooks
  pages/         # Main screens (templates/pages in Atomic Design)
  types/         # TypeScript types and interfaces
  ui/            # UI primitives and styled components
  App.tsx        # Application entry point
  RehabApp.apk   # Prebuilt Android application
  Instrukcja włączenia.txt  # Polish run instructions
  app.json
  babel.config.js
  eas.json
  package.json
  tsconfig.json
```

---

## Running the project locally

You can either:

- run the app via **Expo** from source code, or  
- install the prebuilt Android APK on a device (`RehabApp.apk`).

### 1. Run from source (Expo)

#### Prerequisites

- Node.js (recommended 18+)
- npm or yarn
- Expo CLI (`npx` is enough, global install optional)
- Android emulator or a physical device with Expo Go app

#### Setup

From the project root:

```bash
npm install
```

(or)

```bash
yarn install
```

#### Start the development server

```bash
npx expo start
```

This will start Metro bundler. Then you can:

- scan the QR code with **Expo Go** on your Android device, or  
- press `a` in the terminal to open the Android emulator.

Configuration for builds and Expo is stored in `app.json` and `eas.json`.

---

### 2. Run the prebuilt APK (Android)

In the root of the repository there is a ready-to-install file:

- `RehabApp.apk`

To use it:

1. Download the file to your Android device.
2. Enable installation from unknown sources (if required by the OS).
3. Install the APK and run **RehabApp** directly on the device.

This is useful for quickly demonstrating the app without setting up a development environment.

---