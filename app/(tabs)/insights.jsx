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

const TIPS = [
    { id: '1', title: 'The 50/30/20 Rule', content: 'Allocate 50% to needs, 30% to wants, 20% to savings', icon: '📊' },
    { id: '2', title: 'Pay Yourself First', content: 'Save before spending on anything else', icon: '💰' },
    { id: '3', title: 'Track Every Cedi', content: 'Know where your money goes each day', icon: '📝' },
];

export default function InsightsScreen() {
    const [activeTab, setActiveTab] = useState('overview');
    const user = useAppStore((state) => state.user);
    const getCategorySpending = useAppStore((state) => state.getCategorySpending);
    const getBudgetStatus = useAppStore((state) => state.getBudgetStatus);
    const getSpendingWarnings = useAppStore((state) => state.getSpendingWarnings);

    const categorySpending = getCategorySpending();
    const budgetStatus = getBudgetStatus();
    const warnings = getSpendingWarnings();

    const totalSpending = Object.values(categorySpending).reduce((a, b) => a + b, 0);

    const getCategoryInfo = (key) => {
        return SPENDING_CATEGORIES[key] || SPENDING_CATEGORIES.OTHER;
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.title}>Insights 📊</Text>
                <View style={styles.scoreBadge}>
                    <Text style={styles.scoreText}>💪 {user.disciplineScore}%</Text>
                </View>
            </View>

            {/* Tabs */}
            <View style={styles.tabs}>
                {['overview', 'categories', 'tips'].map((tab) => (
                    <TouchableOpacity
                        key={tab}
                        style={[styles.tab, activeTab === tab && styles.tabActive]}
                        onPress={() => setActiveTab(tab)}
                    >
                        <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {activeTab === 'overview' && (
                    <>
                        {/* Budget Overview */}
                        <Animated.View
                            style={styles.overviewCard}
                            entering={FadeInDown.duration(500)}
                        >
                            <Text style={styles.cardTitle}>Budget Status</Text>

                            <View style={styles.budgetRow}>
                                <View style={styles.budgetItem}>
                                    <Text style={styles.budgetLabel}>Daily</Text>
                                    <View style={styles.budgetMeter}>
                                        <View style={styles.meterTrack}>
                                            <View style={[
                                                styles.meterFill,
                                                { width: `${Math.min(budgetStatus.daily.percentage, 100)}%` },
                                                budgetStatus.daily.percentage > 75 && styles.meterFillWarning,
                                            ]} />
                                        </View>
                                        <Text style={styles.budgetPercent}>{budgetStatus.daily.percentage}%</Text>
                                    </View>
                                </View>
                                <View style={styles.budgetItem}>
                                    <Text style={styles.budgetLabel}>Weekly</Text>
                                    <View style={styles.budgetMeter}>
                                        <View style={styles.meterTrack}>
                                            <View style={[
                                                styles.meterFill,
                                                { width: `${Math.min(budgetStatus.weekly.percentage, 100)}%` }
                                            ]} />
                                        </View>
                                        <Text style={styles.budgetPercent}>{budgetStatus.weekly.percentage}%</Text>
                                    </View>
                                </View>
                                <View style={styles.budgetItem}>
                                    <Text style={styles.budgetLabel}>Monthly</Text>
                                    <View style={styles.budgetMeter}>
                                        <View style={styles.meterTrack}>
                                            <View style={[
                                                styles.meterFill,
                                                { width: `${Math.min(budgetStatus.monthly.percentage, 100)}%` }
                                            ]} />
                                        </View>
                                        <Text style={styles.budgetPercent}>{budgetStatus.monthly.percentage}%</Text>
                                    </View>
                                </View>
                            </View>
                        </Animated.View>

                        {/* Warnings */}
                        {warnings.length > 0 && (
                            <Animated.View
                                style={styles.warningCard}
                                entering={FadeInUp.delay(100).duration(500)}
                            >
                                <Text style={styles.warningTitle}>⚠️ Spending Alerts</Text>
                                {warnings.map((w, i) => (
                                    <View key={i} style={styles.warningRow}>
                                        <Text style={styles.warningIcon}>{getCategoryInfo(w.category).icon}</Text>
                                        <View style={styles.warningInfo}>
                                            <Text style={styles.warningCategory}>{getCategoryInfo(w.category).label}</Text>
                                            <Text style={styles.warningText}>
                                                {w.percentageIncrease}% higher than usual
                                            </Text>
                                        </View>
                                    </View>
                                ))}
                            </Animated.View>
                        )}

                        {/* Discipline Score */}
                        <Animated.View
                            style={styles.scoreCard}
                            entering={FadeInUp.delay(200).duration(500)}
                        >
                            <Text style={styles.cardTitle}>Your Discipline Score</Text>
                            <View style={styles.scoreMeter}>
                                <View style={styles.scoreMeterTrack}>
                                    <Animated.View
                                        style={[
                                            styles.scoreMeterFill,
                                            { width: `${user.disciplineScore}%` }
                                        ]}
                                    />
                                </View>
                                <Text style={styles.scoreMeterValue}>{user.disciplineScore}%</Text>
                            </View>
                            <Text style={styles.scoreMessage}>
                                {user.disciplineScore >= 70
                                    ? "Great job! You're building strong financial habits! 🎉"
                                    : "Keep going! Every saved Cedi counts! 💪"}
                            </Text>
                        </Animated.View>
                    </>
                )}

                {activeTab === 'categories' && (
                    <Animated.View entering={FadeIn.duration(400)}>
                        <View style={styles.categoryHeader}>
                            <Text style={styles.cardTitle}>Spending by Category</Text>
                            <Text style={styles.totalSpending}>
                                Total: GH₵{totalSpending.toLocaleString()}
                            </Text>
                        </View>

                        <View style={styles.categoriesList}>
                            {Object.entries(categorySpending)
                                .sort((a, b) => b[1] - a[1])
                                .map(([key, value], index) => {
                                    const catInfo = getCategoryInfo(key);
                                    const percentage = totalSpending > 0 ? Math.round((value / totalSpending) * 100) : 0;
                                    return (
                                        <Animated.View
                                            key={key}
                                            style={styles.categoryCard}
                                            entering={FadeInUp.delay(index * 50).duration(300)}
                                        >
                                            <View style={[styles.categoryIcon, { backgroundColor: catInfo.color + '20' }]}>
                                                <Ionicons name={catInfo.icon} size={20} color={catInfo.color} />
                                            </View>
                                            <View style={styles.categoryInfo}>
                                                <Text style={styles.categoryName}>{catInfo.label}</Text>
                                                <View style={styles.categoryBar}>
                                                    <View
                                                        style={[
                                                            styles.categoryBarFill,
                                                            { width: `${percentage}%`, backgroundColor: catInfo.color }
                                                        ]}
                                                    />
                                                </View>
                                            </View>
                                            <View style={styles.categoryAmount}>
                                                <Text style={styles.categoryValue}>GH₵{value.toLocaleString()}</Text>
                                                <Text style={styles.categoryPercent}>{percentage}%</Text>
                                            </View>
                                        </Animated.View>
                                    );
                                })}
                        </View>

                        {Object.keys(categorySpending).length === 0 && (
                            <View style={styles.emptyCategories}>
                                <Text style={styles.emptyIcon}>📊</Text>
                                <Text style={styles.emptyText}>No spending data yet</Text>
                            </View>
                        )}
                    </Animated.View>
                )}

                {activeTab === 'tips' && (
                    <>
                        <Text style={styles.sectionTitle}>Financial Tips 💡</Text>
                        {TIPS.map((tip, index) => (
                            <Animated.View
                                key={tip.id}
                                style={styles.tipCard}
                                entering={FadeInUp.delay(index * 100).duration(400)}
                            >
                                <Text style={styles.tipIcon}>{tip.icon}</Text>
                                <View style={styles.tipContent}>
                                    <Text style={styles.tipTitle}>{tip.title}</Text>
                                    <Text style={styles.tipText}>{tip.content}</Text>
                                </View>
                            </Animated.View>
                        ))}
                    </>
                )}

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
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingTop: 60,
        paddingBottom: 16,
        backgroundColor: colors.white,
    },
    title: {
        fontSize: 28,
        fontWeight: '900',
        color: colors.slate[900],
        letterSpacing: -0.5,
    },
    scoreBadge: {
        backgroundColor: colors.emerald[100],
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: borderRadius.full,
    },
    scoreText: {
        fontSize: 14,
        fontWeight: '800',
        color: colors.emerald[700],
    },
    tabs: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        paddingTop: 16,
        backgroundColor: colors.white,
        gap: 8,
    },
    tab: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        borderRadius: borderRadius.lg,
    },
    tabActive: {
        backgroundColor: colors.slate[900],
    },
    tabText: {
        fontSize: 14,
        fontWeight: '700',
        color: colors.slate[500],
    },
    tabTextActive: {
        color: colors.white,
    },
    scrollContent: {
        padding: 20,
    },
    overviewCard: {
        backgroundColor: colors.white,
        borderRadius: borderRadius.xl,
        padding: 20,
        marginBottom: 16,
        ...shadows.sm,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: '800',
        color: colors.slate[900],
        marginBottom: 16,
    },
    budgetRow: {
        gap: 16,
    },
    budgetItem: {
        gap: 8,
    },
    budgetLabel: {
        fontSize: 13,
        fontWeight: '600',
        color: colors.slate[600],
    },
    budgetMeter: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    meterTrack: {
        flex: 1,
        height: 10,
        backgroundColor: colors.slate[100],
        borderRadius: 5,
        overflow: 'hidden',
    },
    meterFill: {
        height: '100%',
        backgroundColor: colors.emerald[500],
        borderRadius: 5,
    },
    meterFillWarning: {
        backgroundColor: colors.amber[500],
    },
    budgetPercent: {
        fontSize: 14,
        fontWeight: '800',
        color: colors.slate[700],
        width: 40,
        textAlign: 'right',
    },
    warningCard: {
        backgroundColor: colors.red[50],
        borderRadius: borderRadius.xl,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: colors.red[200],
    },
    warningTitle: {
        fontSize: 14,
        fontWeight: '800',
        color: colors.red[700],
        marginBottom: 12,
    },
    warningRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 8,
    },
    warningIcon: {
        fontSize: 24,
    },
    warningInfo: {
        flex: 1,
    },
    warningCategory: {
        fontSize: 14,
        fontWeight: '700',
        color: colors.red[800],
    },
    warningText: {
        fontSize: 12,
        color: colors.red[600],
    },
    scoreCard: {
        backgroundColor: colors.white,
        borderRadius: borderRadius.xl,
        padding: 20,
        ...shadows.sm,
    },
    scoreMeter: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 12,
    },
    scoreMeterTrack: {
        flex: 1,
        height: 12,
        backgroundColor: colors.slate[100],
        borderRadius: 6,
        overflow: 'hidden',
    },
    scoreMeterFill: {
        height: '100%',
        backgroundColor: colors.emerald[500],
        borderRadius: 6,
    },
    scoreMeterValue: {
        fontSize: 20,
        fontWeight: '900',
        color: colors.emerald[600],
        minWidth: 50,
        textAlign: 'right',
    },
    scoreMessage: {
        fontSize: 14,
        color: colors.slate[600],
        fontWeight: '500',
    },
    categoryHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    totalSpending: {
        fontSize: 14,
        fontWeight: '700',
        color: colors.slate[500],
    },
    categoriesList: {
        gap: 12,
    },
    categoryCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.white,
        borderRadius: borderRadius.xl,
        padding: 16,
        ...shadows.sm,
    },
    categoryIcon: {
        width: 48,
        height: 48,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 14,
    },
    categoryEmoji: {
        fontSize: 22,
    },
    categoryInfo: {
        flex: 1,
    },
    categoryName: {
        fontSize: 14,
        fontWeight: '700',
        color: colors.slate[900],
        marginBottom: 6,
    },
    categoryBar: {
        height: 6,
        backgroundColor: colors.slate[100],
        borderRadius: 3,
        overflow: 'hidden',
    },
    categoryBarFill: {
        height: '100%',
        borderRadius: 3,
    },
    categoryAmount: {
        alignItems: 'flex-end',
    },
    categoryValue: {
        fontSize: 14,
        fontWeight: '800',
        color: colors.slate[900],
    },
    categoryPercent: {
        fontSize: 12,
        color: colors.slate[500],
        fontWeight: '600',
    },
    emptyCategories: {
        alignItems: 'center',
        padding: 40,
    },
    emptyIcon: {
        fontSize: 48,
        marginBottom: 12,
    },
    emptyText: {
        fontSize: 14,
        color: colors.slate[500],
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '900',
        color: colors.slate[900],
        marginBottom: 16,
    },
    tipCard: {
        flexDirection: 'row',
        backgroundColor: colors.white,
        borderRadius: borderRadius.xl,
        padding: 20,
        marginBottom: 12,
        gap: 16,
        ...shadows.sm,
    },
    tipIcon: {
        fontSize: 32,
    },
    tipContent: {
        flex: 1,
    },
    tipTitle: {
        fontSize: 16,
        fontWeight: '800',
        color: colors.slate[900],
        marginBottom: 4,
    },
    tipText: {
        fontSize: 13,
        color: colors.slate[500],
        lineHeight: 18,
    },
});
