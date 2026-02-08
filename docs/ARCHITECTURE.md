# System Architecture Design - Kipaa Mobile 🏗️

This document outlines the high-level architecture of the Kipaa mobile application, focusing on the frontend structure, state management flow, and simulated backend integration.

## 1. High-Level Architecture
Kipaa follows a **Client-Side MVC (Model-View-Controller)** pattern adapted for React Native + Zustand.

```mermaid
graph TD
    User((User)) -->|Interacts| UI[UI Layer (Screens & Components)]
    UI -->|Triggers Action| Store[Zustand Store (State & Logic)]
    Store -->|Updates State| UI
    Store -->|API Call (Simulated)| Service[Service Layer (Mock API)]
    Service -.->|Returns Data| Store
    Service -.->|Persists Data| Storage[(AsyncStorage / Local DB)]
```

## 2. Component Structure
The application is built using a component-based architecture with Expo Router handling navigation.

### Core Layers
1.  **App Layer (`app/`)**: Handles routing and screen layout.
2.  **Component Layer (`components/`)**: Reusable UI elements (cards, headers, graphs).
3.  **Friction Layer (`components/friction/`)**: Specialized components for behavioral enforcement (Warnings, Modals).
4.  **State Layer (`store/`)**: Global application state and business logic.
5.  **Service Layer (`services/`)**: API abstraction.

```mermaid
classDiagram
    class App {
        +RootLayout
        +AuthStack
        +TabStack
    }
    class Dashboard {
        +WalletCard
        +FreeBalanceCard
        +QuickActions
        +RecentActivity
    }
    class FrictionEngine {
        +checkRiskLevel()
        +enforceCooldown()
        +triggerReflection()
    }
    class Store {
        +User State
        +Transactions
        +Settings
    }

    App --> Dashboard
    Dashboard --> FrictionEngine
    Dashboard ..> Store : Subscribes
    FrictionEngine ..> Store : Updates
```

## 3. Data Flow & State Management
Zustand is the single source of truth. It manages:
*   **User Profile**: Name, balance, settings.
*   **Financial Data**: Transactions, protected pool, budgets.
*   **App State**: Authentication status, active friction modes.

### Authentication Flow
```mermaid
sequenceDiagram
    participant User
    participant LoginScreen
    participant AuthAPI
    participant Store

    User->>LoginScreen: Enters Phone & PIN
    LoginScreen->>AuthAPI: login(phone, pin)
    AuthAPI-->>LoginScreen: Returns User Token
    LoginScreen->>Store: setAuthenticated(true)
    Store-->>User: Redirect to Dashboard
```

### Transaction Flow (Spending)
```mermaid
sequenceDiagram
    participant User
    participant Dashboard
    participant Store
    participant RiskEngine

    User->>Dashboard: Initiates Transaction
    Dashboard->>Store: recordSpending(amount)
    Store->>RiskEngine: calculateNewRiskLevel()
    RiskEngine-->>Store: Returns Risk (Safe/Watch/Breach)
    alt Risk is HIGH
        Store-->>Dashboard: Trigger Warning/Cooldown
    else Risk is SAFE
        Store-->>Dashboard: Transaction Success
    end
```

## 4. Directory Structure Mapping
| Directory | Role | Key Files |
| :--- | :--- | :--- |
| **`app/`** | **Routing** | `_layout.jsx`, `index.jsx` |
| **`components/`** | **UI** | `LinearGradientCard.jsx`, `Button.jsx` |
| **`components/friction/`** | **Psychology** | `WarningBanner.jsx`, `ReflectionModal.jsx` |
| **`store/`** | **Logic** | `useAppStore.js` (The Brain) |
| **`services/`** | **Data** | `api/auth.js`, `api/transaction.js` |
| **`constants/`** | **Config** | `theme.js` (Colors, Spacing) |

## 5. Security Considerations
*   **Biometrics**: (Planned) Integration with `expo-local-authentication`.
*   **Secure Storage**: Sensitive tokens stored in `expo-secure-store`.
*   **Mock Environment**: Current implementation uses simulated delays for network resilience testing.
