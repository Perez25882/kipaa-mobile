import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { colors, borderRadius, shadows, SPENDING_CATEGORIES } from '../../constants/theme';
import { useAppStore } from '../../store/useAppStore';

export default function ProtectedPoolScreen() {
    const user = useAppStore((state) => state.user);
    const transactions = useAppStore((state) => state.transactions);

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerTitleContainer}>
                    <Ionicons name="shield-checkmark" size={28} color={colors.emerald[600]} />
                    <Text style={styles.title}>Protected Pool</Text>
                </View>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Summary Card */}
                <Animated.View
                    style={styles.summaryCard}
                    entering={FadeInDown.duration(500)}
                >
                    <View style={styles.summaryHeader}>
                        <Text style={styles.summaryLabel}>Total Protected Funds</Text>
                        <Ionicons name="lock-closed" size={20} color={colors.slate[400]} />
                    </View>
                    <Text style={styles.summaryAmount}>
                        GH₵{user.protectedBalance.toLocaleString()}
                    </Text>
                    <View style={styles.summaryStats}>
                        <View style={styles.summaryStat}>
                            <Text style={styles.summaryStatValue}>
                                {user.promiseStreak} days
                            </Text>
                            <Text style={styles.summaryStatLabel}>Promise Streak</Text>
                        </View>
                        <View style={styles.summaryDivider} />
                        <View style={styles.summaryStat}>
                            <Text style={styles.summaryStatValue}>
                                {user.violationCount}
                            </Text>
                            <Text style={styles.summaryStatLabel}>Violations</Text>
                        </View>
                    </View>
                </Animated.View>

                {/* Info Banner */}
                <Animated.View
                    style={styles.infoBanner}
                    entering={FadeInUp.delay(100).duration(500)}
                >
                    <Ionicons name="information-circle" size={24} color={colors.emerald[600]} />
                    <Text style={styles.infoText}>
                        This money is virtually locked. Spending from here triggers High Friction and breaks your streak.
                    </Text>
                </Animated.View>

                <Text style={styles.sectionTitle}>Protection Stats</Text>

                <View style={styles.statsGrid}>
                    <View style={styles.statBox}>
                        <View style={styles.statBoxHeader}>
                            <Ionicons name="refresh-circle" size={20} color={colors.blue[500]} />
                            <Text style={styles.statBoxLabel}>Auto-Protect</Text>
                        </View>
                        <Text style={[styles.statBoxValue, { color: user.autoProtectEnabled ? colors.emerald[600] : colors.slate[400] }]}>
                            {user.autoProtectEnabled ? 'ON' : 'OFF'}
                        </Text>
                    </View>
                    <View style={styles.statBox}>
                        <View style={styles.statBoxHeader}>
                            <Ionicons name="download" size={20} color={colors.purple[500]} />
                            <Text style={styles.statBoxLabel}>Received</Text>
                        </View>
                        <Text style={styles.statBoxValue}>GH₵{user.totalReceived.toLocaleString()}</Text>
                    </View>
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.slate[50],
    },
    header: {
        paddingHorizontal: 24,
        paddingTop: 60,
        paddingBottom: 16,
        backgroundColor: colors.white,
        borderBottomWidth: 1,
        borderBottomColor: colors.slate[100],
    },
    headerTitleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    title: {
        fontSize: 24,
        fontWeight: '900',
        color: colors.slate[900],
        letterSpacing: -0.5,
    },
    scrollContent: {
        padding: 20,
    },
    summaryCard: {
        backgroundColor: colors.slate[900],
        borderRadius: borderRadius['2xl'],
        padding: 24,
        marginBottom: 16,
        ...shadows.lg,
    },
    summaryHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    summaryLabel: {
        fontSize: 14,
        color: colors.slate[400],
        fontWeight: '500',
    },
    summaryAmount: {
        fontSize: 36,
        fontWeight: '900',
        color: colors.white,
        letterSpacing: -1,
        marginBottom: 20,
    },
    summaryStats: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.slate[800],
        padding: 16,
        borderRadius: borderRadius.xl,
    },
    summaryStat: {
        flex: 1,
        alignItems: 'center',
    },
    summaryDivider: {
        width: 1,
        height: 30,
        backgroundColor: colors.slate[600],
        marginHorizontal: 16,
    },
    summaryStatValue: {
        fontSize: 18,
        fontWeight: '800',
        color: colors.emerald[400],
        marginBottom: 4,
    },
    summaryStatLabel: {
        fontSize: 11,
        color: colors.slate[400],
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    infoBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.emerald[50],
        borderRadius: borderRadius.lg,
        padding: 16,
        marginBottom: 32,
        gap: 12,
        borderWidth: 1,
        borderColor: colors.emerald[200],
    },
    infoText: {
        flex: 1,
        fontSize: 13,
        color: colors.emerald[900],
        fontWeight: '500',
        lineHeight: 18,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: colors.slate[900],
        marginBottom: 16,
    },
    statsGrid: {
        flexDirection: 'row',
        gap: 12,
    },
    statBox: {
        flex: 1,
        backgroundColor: colors.white,
        padding: 16,
        borderRadius: borderRadius.xl,
        ...shadows.sm,
    },
    statBoxHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 8,
    },
    statBoxLabel: {
        fontSize: 12,
        color: colors.slate[500],
        fontWeight: '600',
    },
    statBoxValue: {
        fontSize: 18,
        fontWeight: '800',
        color: colors.slate[900],
    },
});
