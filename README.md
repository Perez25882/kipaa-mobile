# Kipaa - Your Trusted Financial Guardian 🛡️

**Kipaa** is a React Native mobile application designed to help users in Ghana develop strong financial discipline. Unlike typical banking apps that make spending easier, Kipaa introduces **positive friction** to prevent impulse buying and secure your future.

> "Stop Impulse Spending. Build Real Wealth."

## 🚀 Key Features

*   **🛡️ Protected Pool**: A virtual "vault" that locks a portion of your funds. Accessing it requires breaking a promise (resetting your streak).
*   **⚠️ Smart Friction**:
    *   **Cooldowns**: Mandatory waiting periods before accessing protected funds.
    *   **Reflection**: Prompts to make you think ("Do you really need this?") before big spends.
    *   **Psychological Tones**: The app adapts its voice (Gentle, Firm, Strict) based on your discipline.
*   **📊 Insightful Monitoring**:
    *   **Free Balance**: Clearly shows what is *safe* to spend vs. total balance.
    *   **Risk Levels**: Visual indicators (Safe, Watch, Danger, Breach) of your financial health.
*   **🔐 MoMo Integration (Simulated)**: seamless "connection" to Mobile Money for tracking income and expenses.

## 🛠️ Tech Stack

*   **Framework**: [React Native](https://reactnative.dev/) (via [Expo](https://expo.dev/))
*   **Language**: JavaScript (ES6+)
*   **State Management**: [Zustand](https://github.com/pmndrs/zustand) (with simulated async actions)
*   **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction/) (File-based routing)
*   **Animations**: [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
*   **UI Components**: Custom components with `StyleSheet` & `LinearGradient`.
*   **Icons**: Ionicons (@expo/vector-icons)

## 📱 Getting Started

### Prerequisites
*   Node.js (LTS recommended)
*   npm or yarn
*   Expo Go app on your phone (for physical device testing) or Android Emulator/iOS Simulator.

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/your-username/kipaa-mobile.git
    cd kipaa-mobile
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Start the app**:
    *   *Note: Use `--offline` if you encounter network issues with Expo servers.*
    ```bash
    npx expo start --offline
    ```

4.  **Run on Device**:
    *   Scan the QR code with your phone (Android) or Camera (iOS).
    *   Press `a` for Android Emulator.
    *   Press `i` for iOS Simulator (macOS only).

## 📂 Project Structure

```
kipaa-mobile/
├── app/                    # Expo Router Screens
│   ├── (auth)/             # Authentication Flow (Login, OTP, Onboarding)
│   ├── (tabs)/             # Main App Tabs (Dashboard, Protection, Expenses, Insights)
│   ├── _layout.jsx         # Root Layout & Splash Screen
│   └── ...
├── components/             # Reusable UI Components
│   ├── friction/           # Psychological modules (Warnings, Modals)
│   └── ...
├── constants/              # Design Tokens (Colors, Typography)
│   └── theme.js
├── services/               # Simulated APIs
│   ├── api/                # Auth, Transaction, Notification services
│   └── ...
├── store/                  # Global State (Zustand)
│   └── useAppStore.js      # Core Logic (Risk Engine, User State)
└── docs/                   # Architecture & Design Documents
```

## 🧠 Core Concepts

### The "Free Balance"
Kipaa calculates your **Free Balance** as:
`Free Balance = Total MoMo Balance - Protected Pool`

If your *Free Balance* drops below your *Safety Buffer* (30% of total), the app enters **Watch Mode** or **Danger Mode**, changing UI colors to alert you.

### Psychological Tones
*   **Gentle 🟢**: Helpful nudges. "Everything looks good!"
*   **Firm 🟡**: Stern warnings. "Watch your spending."
*   **Strict 🔴**: Drill sergeant mode. "You are breaking your promises!"

## 🤝 Contributing
1.  Fork the repo
2.  Create your feature branch (`git checkout -b feature/amazing-feature`)
3.  Commit your changes (`git commit -m 'Add some amazing feature'`)
4.  Push to the branch (`git push origin feature/amazing-feature`)
5.  Open a Pull Request

## 📄 License
This project is licensed under the MIT License.
