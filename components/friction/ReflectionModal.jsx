import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Modal,
    Pressable,
} from 'react-native';
import Animated, {
    FadeIn,
    FadeOut,
    SlideInDown,
    useSharedValue,
    useAnimatedStyle,
    withTiming,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { colors, borderRadius, shadows } from '../../constants/theme';
import { useAppStore } from '../../store/useAppStore';

/**
 * ReflectionModal - Friction for DANGER state (90-99% budget)
 * Shows a reflection prompt with delayed confirm button
 */
export default function ReflectionModal({
    visible = false,
    amount = 0,
    description = '',
    onConfirm,
    onCancel,
}) {
    const settings = useAppStore((state) => state.settings);
    const delaySeconds = settings.friction?.reflectionDelaySeconds || 3;

    const [countdown, setCountdown] = useState(delaySeconds);
    const [canConfirm, setCanConfirm] = useState(false);

    const progress = useSharedValue(0);

    // Reset countdown when modal opens
    useEffect(() => {
        if (visible) {
            setCountdown(delaySeconds);
            setCanConfirm(false);
            progress.value = 0;
            progress.value = withTiming(1, { duration: delaySeconds * 1000 });
        }
    }, [visible, delaySeconds]);

    // Countdown timer
    useEffect(() => {
        if (!visible || canConfirm) return;

        if (countdown <= 0) {
            setCanConfirm(true);
            return;
        }

        const timer = setTimeout(() => {
            setCountdown(c => c - 1);
        }, 1000);

        return () => clearTimeout(timer);
    }, [visible, countdown, canConfirm]);

    const progressStyle = useAnimatedStyle(() => ({
        width: `${progress.value * 100}%`,
    }));

    const handleConfirm = useCallback(() => {
        if (!canConfirm) return;
        onConfirm?.();
    }, [canConfirm, onConfirm]);

    const handleCancel = useCallback(() => {
        onCancel?.();
    }, [onCancel]);

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            statusBarTranslucent
        >
            <View style={styles.overlay}>
                <Animated.View
                    style={styles.modal}
                    entering={SlideInDown.duration(400).springify()}
                >
                    {/* Icon */}
                    <View style={styles.iconContainer}>
                        <Ionicons name="bulb" size={32} color={colors.amber[600]} />
                    </View>

                    {/* Title */}
                    <Text style={styles.title}>Take a moment...</Text>

                    {/* Message */}
                    <Text style={styles.message}>
                        You're about to spend{' '}
                        <Text style={styles.amount}>GH₵{amount.toLocaleString()}</Text>
                        {description ? ` on "${description}"` : ''}.
                    </Text>

                    <Text style={styles.subMessage}>
                        This breaks your daily budget promise. Is this essential or impulse?
                    </Text>

                    {/* Progress bar (delay timer) */}
                    <View style={styles.progressContainer}>
                        <View style={styles.progressTrack}>
                            <Animated.View style={[styles.progressFill, progressStyle]} />
                        </View>
                        {!canConfirm && (
                            <Text style={styles.countdownText}>
                                Wait {countdown}s to confirm
                            </Text>
                        )}
                    </View>

                    {/* Buttons */}
                    <View style={styles.buttons}>
                        <TouchableOpacity
                            style={styles.cancelButton}
                            onPress={handleCancel}
                        >
                            <Text style={styles.cancelText}>I'll skip this</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.confirmButton,
                                !canConfirm && styles.confirmButtonDisabled,
                            ]}
                            onPress={handleConfirm}
                            disabled={!canConfirm}
                        >
                            <Text style={[
                                styles.confirmText,
                                !canConfirm && styles.confirmTextDisabled,
                            ]}>
                                {canConfirm ? 'Yes, I need it' : 'Please wait...'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </Animated.View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    modal: {
        backgroundColor: colors.white,
        borderRadius: borderRadius['2xl'],
        padding: 28,
        width: '100%',
        maxWidth: 360,
        alignItems: 'center',
        ...shadows.lg,
    },
    iconContainer: {
        width: 72,
        height: 72,
        borderRadius: 36,
        backgroundColor: colors.amber[100],
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
    },
    icon: {
        fontSize: 36,
    },
    title: {
        fontSize: 22,
        fontWeight: '900',
        color: colors.slate[900],
        marginBottom: 12,
        textAlign: 'center',
    },
    message: {
        fontSize: 15,
        color: colors.slate[600],
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 8,
    },
    amount: {
        fontWeight: '800',
        color: colors.slate[900],
    },
    subMessage: {
        fontSize: 13,
        color: colors.slate[500],
        textAlign: 'center',
        lineHeight: 18,
        marginBottom: 20,
    },
    progressContainer: {
        width: '100%',
        marginBottom: 24,
        alignItems: 'center',
    },
    progressTrack: {
        width: '100%',
        height: 6,
        backgroundColor: colors.slate[100],
        borderRadius: 3,
        overflow: 'hidden',
        marginBottom: 8,
    },
    progressFill: {
        height: '100%',
        backgroundColor: colors.amber[500],
        borderRadius: 3,
    },
    countdownText: {
        fontSize: 12,
        color: colors.slate[400],
        fontWeight: '600',
    },
    buttons: {
        width: '100%',
        gap: 12,
    },
    cancelButton: {
        backgroundColor: colors.emerald[500],
        borderRadius: borderRadius.xl,
        paddingVertical: 16,
        alignItems: 'center',
    },
    cancelText: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.white,
    },
    confirmButton: {
        backgroundColor: colors.slate[100],
        borderRadius: borderRadius.xl,
        paddingVertical: 16,
        alignItems: 'center',
    },
    confirmButtonDisabled: {
        opacity: 0.5,
    },
    confirmText: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.slate[600],
    },
    confirmTextDisabled: {
        color: colors.slate[400],
    },
});
