import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
    FadeIn,
    useSharedValue,
    useAnimatedStyle,
    withTiming,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { colors, borderRadius, shadows } from '../../constants/theme';
import { useAppStore } from '../../store/useAppStore';

/**
 * CooldownOverlay - Full-screen overlay for LIMIT state (≥100% budget)
 * Shows countdown timer, cannot be dismissed until cooldown ends
 */
export default function CooldownOverlay({ visible = false, onCooldownEnd }) {
    const getCooldownRemaining = useAppStore((state) => state.getCooldownRemaining);
    const clearCooldown = useAppStore((state) => state.clearCooldown);

    const [remaining, setRemaining] = useState(getCooldownRemaining());
    const progress = useSharedValue(0);

    // Update countdown every second
    useEffect(() => {
        if (!visible) return;

        const initialRemaining = getCooldownRemaining();
        setRemaining(initialRemaining);

        const interval = setInterval(() => {
            const current = getCooldownRemaining();
            setRemaining(current);

            if (current <= 0) {
                clearInterval(interval);
                clearCooldown();
                onCooldownEnd?.();
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [visible]);

    // Animate progress
    useEffect(() => {
        if (remaining > 0) {
            const total = getCooldownRemaining();
            progress.value = withTiming((total - remaining) / total, { duration: 1000 });
        }
    }, [remaining]);

    const progressStyle = useAnimatedStyle(() => ({
        width: `${progress.value * 100}%`,
    }));

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    if (!visible) return null;

    return (
        <View style={styles.overlay}>
            <Animated.View
                style={styles.modal}
                entering={FadeIn.duration(300)}
            >
                {/* Icon */}
                <View style={styles.iconContainer}>
                    <Ionicons name="pause" size={32} color={colors.rose[600]} />
                </View>

                {/* Title */}
                <Text style={styles.title}>Spending Paused</Text>

                {/* Message */}
                <Text style={styles.message}>
                    You've reached your daily budget limit. Take this time to reflect on your spending.
                </Text>

                {/* Countdown */}
                <View style={styles.countdownContainer}>
                    <Text style={styles.countdownLabel}>Resume in</Text>
                    <Text style={styles.countdown}>{formatTime(remaining)}</Text>
                </View>

                {/* Progress */}
                <View style={styles.progressTrack}>
                    <Animated.View style={[styles.progressFill, progressStyle]} />
                </View>

                {/* Encouragement */}
                <View style={styles.tipContainer}>
                    <Ionicons name="bulb-outline" size={20} color={colors.emerald[600]} style={{ marginRight: 8 }} />
                    <Text style={styles.tipText}>
                        Use this time to review your expenses or add to your savings goals!
                    </Text>
                </View>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
        zIndex: 1000,
    },
    modal: {
        backgroundColor: colors.white,
        borderRadius: borderRadius['2xl'],
        padding: 32,
        width: '100%',
        maxWidth: 360,
        alignItems: 'center',
        ...shadows.lg,
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: colors.red[100],
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 24,
    },
    icon: {
        fontSize: 40,
    },
    title: {
        fontSize: 24,
        fontWeight: '900',
        color: colors.slate[900],
        marginBottom: 12,
        textAlign: 'center',
    },
    message: {
        fontSize: 14,
        color: colors.slate[500],
        textAlign: 'center',
        lineHeight: 20,
        marginBottom: 28,
    },
    countdownContainer: {
        alignItems: 'center',
        marginBottom: 20,
    },
    countdownLabel: {
        fontSize: 12,
        color: colors.slate[400],
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 8,
    },
    countdown: {
        fontSize: 48,
        fontWeight: '900',
        color: colors.slate[900],
        letterSpacing: 2,
    },
    progressTrack: {
        width: '100%',
        height: 8,
        backgroundColor: colors.slate[100],
        borderRadius: 4,
        overflow: 'hidden',
        marginBottom: 24,
    },
    progressFill: {
        height: '100%',
        backgroundColor: colors.emerald[500],
        borderRadius: 4,
    },
    tipContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor: colors.emerald[50],
        borderRadius: borderRadius.lg,
        padding: 14,
        gap: 10,
    },
    tipIcon: {
        fontSize: 18,
    },
    tipText: {
        flex: 1,
        fontSize: 13,
        color: colors.emerald[700],
        lineHeight: 18,
        fontWeight: '500',
    },
});
