// Color constants matching the app design system
export const colors = {
    // Slate scale
    slate: {
        50: '#f8fafc',
        100: '#f1f5f9',
        200: '#e2e8f0',
        300: '#cbd5e1',
        400: '#94a3b8',
        500: '#64748b',
        600: '#475569',
        700: '#334155',
        800: '#1e293b',
        900: '#0f172a',
        950: '#020617',
    },

    // Emerald (Primary)
    emerald: {
        50: '#ecfdf5',
        100: '#d1fae5',
        200: '#a7f3d0',
        300: '#6ee7b7',
        400: '#34d399',
        500: '#10b981',
        600: '#059669',
        700: '#047857',
        800: '#065f46',
        900: '#064e3b',
    },

    // Cyan (Secondary)
    cyan: {
        50: '#ecfeff',
        100: '#cffafe',
        200: '#a5f3fc',
        300: '#67e8f9',
        400: '#22d3ee',
        500: '#06b6d4',
        600: '#0891b2',
        700: '#0e7490',
        800: '#155e75',
        900: '#164e63',
    },

    // Amber (Warning)
    amber: {
        50: '#fffbeb',
        100: '#fef3c7',
        200: '#fde68a',
        300: '#fcd34d',
        400: '#fbbf24',
        500: '#f59e0b',
        600: '#d97706',
        700: '#b45309',
        800: '#92400e',
        900: '#78350f',
    },

    // Red (Error/Danger)
    red: {
        50: '#fef2f2',
        100: '#fee2e2',
        200: '#fecaca',
        300: '#fca5a5',
        400: '#f87171',
        500: '#ef4444',
        600: '#dc2626',
        700: '#b91c1c',
        800: '#991b1b',
        900: '#7f1d1d',
    },

    // Purple
    purple: {
        50: '#faf5ff',
        100: '#f3e8ff',
        200: '#e9d5ff',
        300: '#d8b4fe',
        400: '#c084fc',
        500: '#a855f7',
        600: '#9333ea',
        700: '#7c3aed',
        800: '#6b21a8',
        900: '#581c87',
    },

    // Blue
    blue: {
        50: '#eff6ff',
        100: '#dbeafe',
        200: '#bfdbfe',
        300: '#93c5fd',
        400: '#60a5fa',
        500: '#3b82f6',
        600: '#2563eb',
        700: '#1d4ed8',
        800: '#1e40af',
        900: '#1e3a8a',
    },

    // Rose/Pink
    rose: {
        50: '#fff1f2',
        100: '#ffe4e6',
        200: '#fecdd3',
        300: '#fda4af',
        400: '#fb7185',
        500: '#f43f5e',
        600: '#e11d48',
        700: '#be123c',
        800: '#9f1239',
        900: '#881337',
    },

    // Utility colors
    white: '#ffffff',
    black: '#000000',
    transparent: 'transparent',
};

// Spacing scale
export const spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    '2xl': 48,
    '3xl': 64,
};

// Border radius
export const borderRadius = {
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    '2xl': 40,
    '3xl': 48,
    full: 9999,
};

// Font sizes
export const fontSize = {
    xs: 10,
    sm: 12,
    base: 14,
    lg: 16,
    xl: 18,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
};

// Font weights
export const fontWeight = {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
    black: '900',
};

// Shadows for iOS and Android
export const shadows = {
    sm: {
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    md: {
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 3,
    },
    lg: {
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.15,
        shadowRadius: 20,
        elevation: 6,
    },
    xl: {
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 20 },
        shadowOpacity: 0.2,
        shadowRadius: 30,
        elevation: 10,
    },
    emerald: {
        shadowColor: colors.emerald[500],
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 8,
    },
};

// Spending categories for expense tracking
// Spending categories for expense tracking
export const SPENDING_CATEGORIES = {
    FOOD: { label: 'Food & Drinks', icon: 'fast-food-outline', color: colors.amber[500] },
    TRANSPORT: { label: 'Transport', icon: 'car-outline', color: colors.blue[500] },
    UTILITIES: { label: 'Utilities', icon: 'flash-outline', color: colors.purple[500] },
    SHOPPING: { label: 'Shopping', icon: 'cart-outline', color: colors.rose[500] },
    HEALTH: { label: 'Health', icon: 'medkit-outline', color: colors.emerald[500] },
    EDUCATION: { label: 'Education', icon: 'school-outline', color: colors.cyan[500] },
    AIRTIME: { label: 'Airtime & Data', icon: 'phone-portrait-outline', color: colors.blue[400] },
    TRANSFER: { label: 'Transfers', icon: 'cash-outline', color: colors.slate[500] },
    SALARY: { label: 'Salary', icon: 'wallet-outline', color: colors.emerald[500] },
    PROTECTED: { label: 'Protected Pool', icon: 'lock-closed-outline', color: colors.purple[500] },
    OTHER: { label: 'Other', icon: 'cube-outline', color: colors.slate[400] },
};

// Savings goal categories
export const SAVINGS_CATEGORIES = {
    EMERGENCY: { label: 'Emergency Fund', icon: 'shield-checkmark', color: colors.red[500] },
    BUSINESS: { label: 'Business', icon: 'briefcase', color: colors.blue[500] },
    EDUCATION: { label: 'Education', icon: 'school', color: colors.purple[500] },
    TRAVEL: { label: 'Travel', icon: 'airplane', color: colors.amber[500] },
    PROPERTY: { label: 'Property', icon: 'home', color: colors.emerald[500] },
    HEALTH: { label: 'Health', icon: 'heart', color: colors.rose[500] },
    CUSTOM: { label: 'Custom Goal', icon: 'star', color: colors.cyan[500] },
};
