import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, Pressable } from 'react-native';
import Animated, { SlideInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { colors, borderRadius, shadows } from '../../constants/theme';
import { useAppStore } from '../../store/useAppStore';

export default function ProtectionPrompt({ visible, amount, source, onProtect, onSkip }) {
    if (!visible) return null;

    const autoProtectEnabled = useAppStore(state => state.user.autoProtectEnabled);
    const [selectedPercent, setSelectedPercent] = useState(autoProtectEnabled ? 0.10 : 0);

    const handleConfirm = () => {
        const protectAmount = Math.round(amount * selectedPercent);
        onProtect(protectAmount);
    };

    return (
        <Modal visible={visible} transparent animationType="fade" statusBarTranslucent>
            <View style={styles.overlay}>
                <Animated.View style={styles.modal} entering={SlideInDown.springify()}>
                    <View style={styles.iconContainer}>
                        <Ionicons name="shield-checkmark" size={32} color={colors.emerald[600]} />
                    </View>

                    <Text style={styles.title}>Secure Your Income</Text>
                    <Text style={styles.message}>
                        You received <Text style={styles.amount}>GH₵{amount.toLocaleString()}</Text> from {source}.
                    </Text>
                    <Text style={styles.subMessage}>
                        How much should be moved to your Protected Pool?
                    </Text>

                    <View style={styles.options}>
                        {[0, 0.05, 0.10, 0.20].map((pct) => (
                            <TouchableOpacity
                                key={pct}
                                style={[
                                    styles.optionChip,
                                    selectedPercent === pct && styles.optionChipActive
                                ]}
                                onPress={() => setSelectedPercent(pct)}
                            >
                                <Text style={[
                                    styles.optionText,
                                    selectedPercent === pct && styles.optionTextActive
                                ]}>
                                    {pct === 0 ? 'None' : `${pct * 100}%`}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    <Text style={styles.previewText}>
                        Protecting: GH₵{(amount * selectedPercent).toLocaleString()}
                    </Text>

                    <View style={styles.buttons}>
                        <TouchableOpacity style={styles.skipButton} onPress={onSkip}>
                            <Text style={styles.skipText}>Skip for now</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
                            <Text style={styles.confirmText}>Secure Funds</Text>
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
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'flex-end',
    },
    modal: {
        backgroundColor: colors.white,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        paddingBottom: 40,
        alignItems: 'center',
    },
    iconContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: colors.emerald[100],
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },
    title: {
        fontSize: 20,
        fontWeight: '900',
        color: colors.slate[900],
        marginBottom: 8,
    },
    message: {
        fontSize: 16,
        color: colors.slate[600],
        textAlign: 'center',
    },
    amount: {
        fontWeight: '800',
        color: colors.emerald[600],
    },
    subMessage: {
        fontSize: 14,
        color: colors.slate[400],
        marginBottom: 24,
        textAlign: 'center',
    },
    options: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 16,
    },
    optionChip: {
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: borderRadius.full,
        backgroundColor: colors.slate[100],
    },
    optionChipActive: {
        backgroundColor: colors.slate[900],
    },
    optionText: {
        fontWeight: '700',
        color: colors.slate[600],
    },
    optionTextActive: {
        color: colors.white,
    },
    previewText: {
        fontSize: 16,
        fontWeight: '800',
        color: colors.slate[900],
        marginBottom: 24,
    },
    buttons: {
        flexDirection: 'row',
        width: '100%',
        gap: 12,
    },
    skipButton: {
        flex: 1,
        padding: 16,
        alignItems: 'center',
    },
    skipText: {
        fontWeight: '700',
        color: colors.slate[500],
    },
    confirmButton: {
        flex: 2,
        backgroundColor: colors.emerald[500],
        borderRadius: borderRadius.xl,
        padding: 16,
        alignItems: 'center',
    },
    confirmText: {
        color: colors.white,
        fontWeight: '800',
    },
});
