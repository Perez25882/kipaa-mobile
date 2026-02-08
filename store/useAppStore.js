import { create } from 'zustand';

// ========== CONSTANTS ==========

// Risk Levels (Financial Health Status)
export const RISK_LEVELS = {
    SAFE: 'SAFE',       // Green: Free Balance > Buffer
    WATCH: 'WATCH',     // Yellow: Free Balance <= Buffer
    DANGER: 'DANGER',   // Orange: Free Balance <= 50% Buffer
    BREACH: 'BREACH',   // Red: Free Balance <= 0 (Using Protected Funds)
};

// Personality Tones (Based on Violation Count)
export const TONES = {
    GENTLE: 'GENTLE',   // 0-2 violations (Guide/Teacher)
    FIRM: 'FIRM',       // 3-5 violations (Strict Coach)
    STRICT: 'STRICT',   // 6+ violations (Drill Sergeant)
};

// Configuration
const BUFFER_PERCENTAGE = 0.30; // 30% of Total Balance should be buffer

// ========== ACTIVITY FEED HELPER ==========
// Generates activity items from transactions and checks
const generateActivityFeed = (transactions, violations) => {
    // Merge actual transactions with violation events if needed
    // For now, just return transactions sorted by date
    return [...transactions].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
};

// ========== STORE INITIALIZATION ==========

// Default User (Simulated MoMo Data)
const defaultUser = {
    id: 'user-1',
    name: 'Kwame',
    phone: '+233 24 123 4567',

    // Core Balances
    currentBalance: 3120.45,  // Total Real Money (MoMo)
    protectedBalance: 1250.00, // Virtual "Do Not Touch" Pool

    // Stats
    totalReceived: 8500.00,
    totalSpent: 5379.55,
    lastIncomeTimestamp: new Date(Date.now() - 86400000).toISOString(),

    // Behavior Tracking
    promiseStreak: 15,        // Days keeping promises
    violationCount: 1,        // Times breached protected pool
    disciplineScore: 85,      // Score for Insights (0-100)

    // Settings
    autoProtectEnabled: false,
    autoProtectRate: 0.10,    // Default 10%
    skippedProtectionCount: 0,
};

// Transactions (History)
const defaultTransactions = [
    {
        id: 'tx-1',
        type: 'EXPENSE',
        category: 'FOOD',
        amount: 45.00,
        description: 'Chopbar Lunch',
        timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
    },
    {
        id: 'tx-2',
        type: 'INCOME',
        category: 'SALARY',
        amount: 2500.00,
        description: 'Salary Payment',
        timestamp: new Date(Date.now() - 86400000).toISOString(),
    },
];

export const useAppStore = create((set, get) => ({
    // State
    user: defaultUser,
    transactions: defaultTransactions,
    riskLevel: RISK_LEVELS.SAFE,
    notifications: [],
    pendingPhone: null,
    isAuthenticated: false,
    cooldownEndTimestamp: null,

    // Settings (Restored)
    settings: {
        notifications: {
            transactionAlerts: true,
            spendingWarnings: true,
            savingsReminders: true,
            weeklyReports: true,
        },
        security: {
            biometricEnabled: false,
            pinRequired: true,
        },
        budget: {
            dailyLimit: 150,
            weeklyLimit: 800,
            monthlyLimit: 2500,
        }
    },

    // Computed Helpers (Getters)
    getFinancialState: () => {
        const { user } = get();
        const freeBalance = user.currentBalance - user.protectedBalance;
        const buffer = user.currentBalance * BUFFER_PERCENTAGE;

        return {
            total: user.currentBalance,
            protected: user.protectedBalance,
            free: freeBalance,
            buffer: buffer,
            isBreach: freeBalance < 0,
        };
    },

    getTone: () => {
        const count = get().user.violationCount;
        if (count <= 2) return TONES.GENTLE;
        if (count <= 5) return TONES.FIRM;
        return TONES.STRICT;
    },

    // Analytics Helpers
    getCategorySpending: () => {
        const { transactions } = get();
        const spending = {};
        transactions
            .filter(t => t.type === 'EXPENSE')
            .forEach(t => {
                spending[t.category] = (spending[t.category] || 0) + t.amount;
            });
        return spending;
    },

    getBudgetStatus: () => {
        // Simplified budget status based on recent spending vs average
        const { transactions } = get();
        // Mock data for now to prevent crash
        return {
            daily: { percentage: 45, limit: 100 },
            weekly: { percentage: 60, limit: 700 },
            monthly: { percentage: 75, limit: 3000 }
        };
    },

    getSpendingWarnings: () => {
        // Mock warnings for now
        return [];
    },

    // ========== ACTIONS ==========

    // 1. Recalculate Risk Engine
    recalculateRisk: () => {
        const { getFinancialState } = get();
        const { free, buffer } = getFinancialState();

        let newLevel = RISK_LEVELS.SAFE;

        if (free <= 0) {
            newLevel = RISK_LEVELS.BREACH;
        } else if (free <= buffer * 0.5) {
            newLevel = RISK_LEVELS.DANGER;
        } else if (free <= buffer) {
            newLevel = RISK_LEVELS.WATCH;
        }

        set({ riskLevel: newLevel });
        return newLevel;
    },

    // 2. Incoming Money (Simulated Telco Sync)
    receiveIncome: (amount, source) => {
        const state = get();
        const newTx = {
            id: `inc-${Date.now()}`,
            type: 'INCOME',
            category: 'INCOME',
            amount,
            description: `Received from ${source}`,
            timestamp: new Date().toISOString(),
        };

        // Update Balance
        const updatedUser = {
            ...state.user,
            currentBalance: state.user.currentBalance + amount,
            totalReceived: state.user.totalReceived + amount,
            lastIncomeTimestamp: new Date().toISOString(),
        };

        set(s => ({
            user: updatedUser,
            transactions: [newTx, ...s.transactions]
        }));

        // Trigger Auto-Protect if enabled
        if (state.user.autoProtectEnabled) {
            get().protectFunds(amount * state.user.autoProtectRate);
        }

        get().recalculateRisk();

        // Return transaction for UI to show prompt
        return newTx;
    },

    // 3. Protect Funds (Add to Protected Pool)
    protectFunds: (amount) => {
        set(state => {
            const newProtected = state.user.protectedBalance + amount;
            // Cap protected at current balance (cannot protect what you don't have)
            const safeProtected = Math.min(newProtected, state.user.currentBalance);

            return {
                user: {
                    ...state.user,
                    protectedBalance: safeProtected,
                    // Reset skip count if they manually protected
                    skippedProtectionCount: 0
                }
            };
        });
        get().recalculateRisk();
    },

    // 4. Record Spending (Simulated or Real)
    recordSpending: (amount, description, category) => {
        const state = get();
        const { free } = state.getFinancialState();

        // Check if this spend causes a breach
        const willBreach = (free - amount) < 0;

        const newTx = {
            id: `exp-${Date.now()}`,
            type: 'EXPENSE',
            category,
            amount,
            description,
            timestamp: new Date().toISOString(),
        };

        const updatedUser = {
            ...state.user,
            currentBalance: state.user.currentBalance - amount,
            totalSpent: state.user.totalSpent + amount,
            // If breached, increment violation count
            violationCount: willBreach ? state.user.violationCount + 1 : state.user.violationCount,
            // Reset streak on breach
            promiseStreak: willBreach ? 0 : state.user.promiseStreak,
        };

        set(s => ({
            user: updatedUser,
            transactions: [newTx, ...s.transactions]
        }));

        get().recalculateRisk();
        return willBreach; // Return true if this was a violation
    },

    // 5. Cooldown Logic
    startCooldown: (durationSeconds) => {
        const end = Date.now() + durationSeconds * 1000;
        set({ cooldownEndTimestamp: end });
    },

    getCooldownRemaining: () => {
        const state = get();
        if (!state.cooldownEndTimestamp) return 0;
        const remaining = Math.ceil((state.cooldownEndTimestamp - Date.now()) / 1000);
        return remaining > 0 ? remaining : 0;
    },

    clearCooldown: () => {
        set({ cooldownEndTimestamp: null });
    },

    // 6. Auth & Actions
    skipProtection: () => {
        set(state => {
            const newCount = state.user.skippedProtectionCount + 1;
            // Auto-enable after 3 skips
            const enableAuto = newCount >= 3;

            return {
                user: {
                    ...state.user,
                    skippedProtectionCount: newCount,
                    autoProtectEnabled: enableAuto ? true : state.user.autoProtectEnabled
                }
            };
        });
    },

    setPendingPhone: (phone) => set({ pendingPhone: phone }),
    setUser: (user) => set({ user }),
    updateUser: (updates) => set((state) => ({ user: { ...state.user, ...updates } })),
    setAuthenticated: (value) => set({ isAuthenticated: value }),
    updateSettings: (updates) => set((state) => ({
        settings: {
            ...state.settings,
            ...updates,
            // Deep merge for nested objects if needed, but shallow for now is fine for top level sections
            notifications: { ...state.settings.notifications, ...(updates.notifications || {}) },
            security: { ...state.settings.security, ...(updates.security || {}) },
            budget: { ...state.settings.budget, ...(updates.budget || {}) },
        }
    })),

    // Reset for demo
    resetDemo: () => {
        set({ user: defaultUser, riskLevel: RISK_LEVELS.SAFE, isAuthenticated: false });
    }
}));
