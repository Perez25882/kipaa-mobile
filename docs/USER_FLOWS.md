# User Flow Diagrams - Kipaa Mobile 🗺️

These diagrams visualize the key user journeys through the application, focusing on the onboarding process, the daily dashboard interaction, and the protected spending logic.

## 1. Onboarding Journey
The first-time user experience (FTUE) designed to capture commitment.

```mermaid
graph LR
    Start((App Launch)) --> Welcome[Splash Screen]
    Welcome --> Auth{Authenticated?}
    
    Auth -- No --> Login[Login/Register]
    Auth -- Yes --> Protect{Protection Setup?}
    
    Login --> Verify[OTP Verification]
    Verify --> Profile[Name Setup]
    Profile --> Goal[Select Goal Asset]
    Goal --> Rate[Set Protection %]
    Rate --> Pin[Set Secure PIN]
    Pin --> Dashboard((Dashboard))
    
    Protect -- Yes --> Dashboard
    Protect -- No --> Rate
```

## 2. Protected Spending Logic
How the app prevents impulse spending via friction.

```mermaid
flowchart TD
    Request([User Attempts Spend]) --> Check{Free Balance > Amount?}
    
    Check -- Yes --> Success[Transaction Approved]
    Check -- No --> Warning{Risk Level?}
    
    Warning -- Watch --> Modal[Show Warning Modal]
    Warning -- Danger --> Reflect[Trigger Reflection Prompt]
    Warning -- Breach --> Cooldown[Enforce 24h Cooldown]
    
    Reflect --> Choice{Proceed?}
    Choice -- Yes --> Penalty[Reset Streak & Approve]
    Choice -- No --> Cancel[Transaction Cancelled]
    
    Cooldown --> Block[Transaction Blocked 🛑]
    Block --> Dashboard((Dashboard))
```

## 3. Daily Usage Loop
The core engagement loop for retaining financial discipline.

```mermaid
journey
    title A Day in the Life of a Kipaa User
    section Morning
      Check Balance: 5: User opens app to see "Safe to Spend" amount
      Receive Income: 4: Salary hits, auto-protect kicks in 🛡️
    section Afternoon
      Impulse Craving: 2: Wants to buy expensive lunch
      Open App: 3: Sees "Danger" risk level ⚠️
      Reflection: 5: Decides to eat affordable meal instead
    section Evening
      Review: 4: Checks daily spending summary
      Streak: 5: Sees "Streak +1" notification 🔥
```

## 4. Navigation Map
The app's screen hierarchy.

```mermaid
graph TD
    Root((Root)) --> AuthStack
    Root --> TabStack(Main Tabs)
    
    AuthStack --> Login
    AuthStack --> OTP
    AuthStack --> Onboarding
    
    TabStack --> Dashboard[🏠 Home]
    TabStack --> Protection[🛡️ Protection]
    TabStack --> Activity[📊 Activity]
    TabStack --> Insights[📈 Insights]
    TabStack --> Settings[⚙️ Settings]
```
