import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { colors, borderRadius } from '../../constants/theme';

/**
 * WarningBanner - Subtle warning for WARNING state (70-89% budget)
 * Non-intrusive, dismissible, but re-appears on next spending action
 */
export default function WarningBanner({
    visible = false,
    onDismiss,
    message,
}) {
    if (!visible) return null;

    const isHighPriority = message && message.includes('Warning');

    return (
        <Animated.View
            style={styles.container}
            entering={SlideInUp.duration(300)}
            exiting={FadeOut.duration(200)}
        >
            <View style={styles.content}>
                <View style={styles.messageRow}>
                    <Ionicons
                        name={isHighPriority ? "warning" : "bulb"}
                        size={18}
                        color={colors.amber[800]}
                        style={{ marginRight: 8 }}
                    />
                    <Text style={styles.message}>{message}</Text>
                </View>
            </View>
            {onDismiss && (
                <TouchableOpacity style={styles.dismissButton} onPress={onDismiss}>
                    <Ionicons name="close" size={16} color={colors.amber[800]} />
                </TouchableOpacity>
            )}
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.amber[50],
        borderBottomWidth: 1,
        borderBottomColor: colors.amber[200],
        paddingHorizontal: 16,
        paddingVertical: 12,
        paddingTop: 50, // Account for status bar
    },
    content: {
        flex: 1,
    },
    messageRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingRight: 8,
    },
    message: {
        fontSize: 13,
        fontWeight: '600',
        color: colors.amber[800],
        lineHeight: 18,
        flex: 1,
    },
    dismissButton: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: colors.amber[100],
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 12,
    },
    dismissText: {
        fontSize: 14,
        color: colors.amber[700],
        fontWeight: '700',
    },
});
