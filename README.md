# InvestorPro App (Assessment UI)

A robust, scalable React Native dashboard application built via Expo and TypeScript, translating the Figma design into a pixel-perfect mobile experience.

## ✨ Features
- **Design Met**: Deep dark theme with precise gold accents, gradients, and micro-transitions matching Figma.
- **Data Layer architecture**: Separated client/server state using Redux Toolkit + TanStack React Query.
- **Navigation architecture**: Composite navigation using `@react-navigation/bottom-tabs` and `@react-navigation/native-stack`.
- **Reusable components**: Built under a scalable Feature-based Domain architecture `(dashboard, investors, commissions, ui)`. Every widget (StatBox, Badge, MilestoneBar) isolates its responsibility to its respective feature.
- **Smart Formatting**: Context-aware utilities automatically handling the formatting of INR and USD currencies, percentages, and locale-based date formats.
- **Built-in Mock API Services**: Built local, typified services matching endpoints with network throttling to mimic latency, paired with interactive loading UI states.

---

## 🛠 Tools & Libraries Used
- **Framework**: React Native + Expo (v54 / latest)
- **Language**: TypeScript (using path aliases to keep imports clean: `@theme`, `@components`, etc.)
- **Navigation**: React Navigation v7 (Native Stack & Bottom Tabs)
- **State Management**: Redux Toolkit (auth/filters) + React Query (async server cache data)
- **Icons**: `@expo/vector-icons` (Ionicons)
- **Fonts**: `@expo-google-fonts/inter`
- **Native Modules Added**: `expo-linear-gradient`, `react-native-reanimated`, `react-native-safe-area-context`

*AI Development Assistance: This application was fully scaffolded, componentized, and typed with the assistance of Google AntiGravity Code Editor, Claude sonnet 4.6(Thinking) and Gemini 3.1 Pro(High) as the AI pair programmers, optimizing build times and guaranteeing component architectures.*

---

## 🚀 Setup & Installation Instructions

### Prerequisites
Make sure to have [Node.js](https://nodejs.org/en) (v18+) and npm installed.

```sh
# Step 1: Clone or extract the directory and navigate into it
cd assesment-ui

# Step 2: Install dependencies
npm install

# Step 3: Run the local development server
npm start
# (Press `i` to run iOS Simulator or `a` to run Android Emulator)
```

---

## 📦 Generating the APK
To submit or install the resulting Android local build (`.apk`), Native Android SDKs or `EAS` (Expo Application Services) are required.

Run the build on Expo's remote servers and generate an APK file by typing:
```bash
npx eas build -p android --profile preview
```

If you have Java & Android Studio locally configured:
```bash
npx expo prebuild --platform android
cd android
./gradlew assembleRelease
# The APK will be printed at android/app/build/outputs/apk/release/app-release.apk
```

---

## 🧠 Assumptions & Technical Decisions

1. **Dual-Currency Dashboard**: As the Figma screenshots display both `₹` (INR) and `$` (USD/USDT), an `AppText` inline header toggle was introduced to conditionally swap primary/secondary currencies in the display matrices via Redux globally.
2. **Tab Switch for Dashboard Actions**: Because 'Commissions' rests as a primary Quick Action from the Dashboard, it redirects to the `EarningsTab` instead of nesting deep inside the Home Stack, preserving context mapping.
3. **Typography Engine**: Expo `Inter` Google fonts were selected since the Figma specs directly mirror modern sans-serif. Instead of scattering `fontFamily` props, it uses an `AppText` atom mapped to semantic Figma keys (`variant="heading1"`, `color="positive"`).
4. **Mocked network delays**: Simulated realistic UX (Skeletons/Spinners) using `setTimeout` promises over a mock data store mapped out to `React Query` hooks.
