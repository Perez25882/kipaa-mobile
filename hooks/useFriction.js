import { useState, useCallback, useMemo } from 'react';
import { useAppStore, RISK_LEVELS } from '../store/useAppStore';

/**
 * useFriction - Risk Engine & Tone Provider
 * replaces budget-based checks with logic based on Free Balance vs Buffer
 */
export function useFriction() {
    const [showReflection, setShowReflection] = useState(false);
    const [showBanner, setShowBanner] = useState(false);
    const [pendingAction, setPendingAction] = useState(null);

    // Store State
    const riskLevel = useAppStore((state) => state.riskLevel);
    const violations = useAppStore((state) => state.user.violationCount);

    // Actions / Helpers
    const recordSpending = useAppStore((state) => state.recordSpending);
    const getFinancialState = useAppStore((state) => state.getFinancialState);
    const getTone = useAppStore((state) => state.getTone);

    // Dismiss friction elements
    const dismissBanner = useCallback(() => setShowBanner(false), []);

    // Handle 'Soft Lock' confirmation (Breach level)
    const handleBreachConfirm = useCallback(() => {
        // Logic for unlocking breach mode would go here
        // For now, we just allow dismissing the specific overlay
    }, []);

    const confirmReflection = useCallback(() => {
        setShowReflection(false);
        if (pendingAction) {
            // Execute spending
            const isBreach = recordSpending(
                pendingAction.amount,
                pendingAction.description,
                pendingAction.category
            );

            pendingAction.onConfirmed?.(isBreach);
            setPendingAction(null);
        }
    }, [pendingAction, recordSpending]);

    const cancelReflection = useCallback(() => {
        setShowReflection(false);
        pendingAction?.onCancelled?.();
        setPendingAction(null);
    }, [pendingAction]);

    /**
     * attemptSpend - Gatekeeper logic based on Risk Level
     */
    const attemptSpend = useCallback((amount, description, category, callbacks = {}) => {
        const { onConfirmed, onCancelled, onBlocked } = callbacks;

        // Calculate hypotheticals
        const finState = getFinancialState();
        const futureFree = finState.free - amount;

        let projectedRisk = RISK_LEVELS.SAFE;
        if (futureFree <= 0) projectedRisk = RISK_LEVELS.BREACH;
        else if (futureFree <= finState.buffer * 0.5) projectedRisk = RISK_LEVELS.DANGER;
        else if (futureFree <= finState.buffer) projectedRisk = RISK_LEVELS.WATCH;

        // Apply Friction based on Projected Risk + Current Risk
        // If we are already in BREACH, we are strictly gated (Soft Lock)
        if (riskLevel === RISK_LEVELS.BREACH) {
            onBlocked?.({ reason: 'BREACH' });
            return;
        }

        // Behavior Switch
        switch (projectedRisk) {
            case RISK_LEVELS.SAFE:
                // No Friction
                recordSpending(amount, description, category);
                onConfirmed?.();
                return;

            case RISK_LEVELS.WATCH:
                // Passive Friction (Banner)
                setShowBanner(true);
                recordSpending(amount, description, category);
                onConfirmed?.();
                return;

            case RISK_LEVELS.DANGER:
                // Active Friction (Reflection Modal)
                setPendingAction({ amount, description, category, onConfirmed, onCancelled });
                setShowReflection(true);
                return;

            case RISK_LEVELS.BREACH:
                // High Friction (Reflection + Warning about Protected Pool)
                setPendingAction({ amount, description, category, onConfirmed, onCancelled });
                setShowReflection(true); // Reusing modal but will show harsher text
                return;

            default:
                recordSpending(amount, description, category);
                onConfirmed?.();
        }
    }, [riskLevel, getFinancialState, recordSpending]);

    // Helper to get text based on personality
    const getPersonalityText = (type) => {
        const tone = getTone();

        // Example Dictionary
        const texts = {
            BANNER: {
                GENTLE: "Heads up, you're dipping into your buffer.",
                FIRM: "Watch out. You are spending your safe margin.",
                STRICT: "Stop. You are eroding your safety buffer."
            },
            MODAL_TITLE: {
                GENTLE: "Just a moment...",
                FIRM: "Think twice.",
                STRICT: "VIOLATION RISK"
            },
            MODAL_BODY: {
                GENTLE: "This transaction will move you closer to your protected funds. Is it essential?",
                FIRM: "You are about to compromise your financial safety. Do you need this?",
                STRICT: "This action endangers your protected pool. It will be recorded as a violation."
            }
        };

        return texts[type]?.[tone] || texts[type]?.GENTLE;
    };

    return {
        // State
        riskLevel,
        frictionStatus: riskLevel, // Mapping for compat
        showBanner,
        showReflection,
        showCooldown: riskLevel === RISK_LEVELS.BREACH, // Cooldown is Breach state
        pendingAction,

        // Actions
        attemptSpend,
        dismissBanner,
        confirmReflection,
        cancelReflection,

        // Helpers
        getPersonalityText,
        violations,
        budgetPercentage: 0, // Deprecated but kept for shape compat if needed
    };
}
