import React, { useState, useCallback } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    RefreshControl,
} from 'react-native';
import { router } from 'expo-router';
import Animated, { FadeIn, FadeInDown, FadeInUp } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import Constants from 'expo-constants';
import { Ionicons } from '@expo/vector-icons';
import { colors, borderRadius, shadows, SPENDING_CATEGORIES } from '../../constants/theme';
import { useAppStore, RISK_LEVELS } from '../../store/useAppStore';
import { WarningBanner, CooldownOverlay } from '../../components/friction';
import { useFriction } from '../../hooks/useFriction';

function QuickActionButton({ icon, label, onPress, primary }) {
    return (
        <TouchableOpacity
            style={[styles.actionButton, primary && styles.actionButtonPrimary]}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <View style={[styles.actionIcon, primary && styles.actionIconPrimary]}>
                <Ionicons name={icon} size={24} color={primary ? colors.white : colors.slate[600]} />
            </View>
            <Text style={[styles.actionLabel, primary && styles.actionLabelPrimary]}>{label}</Text>
        </TouchableOpacity>
    );
}

export default function DashboardScreen() {
    const user = useAppStore((state) => state.user);
    const transactions = useAppStore((state) => state.transactions);
    const riskLevel = useAppStore((state) => state.riskLevel);
    const getFinancialState = useAppStore((state) => state.getFinancialState);
    const [refreshing, setRefreshing] = useState(false);

    // Friction hook for spending enforcement
    const { showBanner, showCooldown, dismissBanner } = useFriction();
    const { protected: protectedAmt, free: freeAmt, buffer } = getFinancialState();

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good morning';
        if (hour < 17) return 'Good afternoon';
        return 'Good evening';
    };

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        setTimeout(() => setRefreshing(false), 1500);
    }, []);

    const getCategoryInfo = (category) => {
        return SPENDING_CATEGORIES[category] || SPENDING_CATEGORIES.OTHER;
    };

    // Calculate buffer progress (Free Balance relative to Safety Buffer)
    const bufferProgress = Math.min(Math.max((freeAmt / buffer) * 100, 0), 100);

    const getRiskColor = () => {
        switch (riskLevel) {
            case RISK_LEVELS.SAFE: return colors.emerald[500];
            case RISK_LEVELS.WATCH: return colors.amber[400];
            case RISK_LEVELS.DANGER: return colors.amber[600]; // Orange-ish
            case RISK_LEVELS.BREACH: return colors.rose[600];
            default: return colors.emerald[500];
        }
    };

    return (
        <View style={styles.container}>
            {/* Friction: Warning Banner */}
            <WarningBanner
                visible={showBanner && riskLevel !== RISK_LEVELS.SAFE}
                percentage={0} // Deprecated prop
                message={riskLevel === 'WATCH' ? "Watch out. Buffer is getting low." : "Warning. Protected funds at risk."}
                onDismiss={dismissBanner}
            />

            {/* Friction: Cooldown Overlay */}
            <CooldownOverlay visible={showCooldown} />

            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>{getGreeting()},</Text>
                    <Text style={styles.userName}>{user.name}</Text>
                </View>
                <TouchableOpacity
                    style={styles.notificationButton}
                    onPress={() => router.push('/notifications')}
                >
                    <Ionicons name="notifications-outline" size={24} color={colors.slate[700]} />
                    <View style={styles.notificationBadge} />
                </TouchableOpacity>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
            >
                {/* MoMo Balance Card */}
                <Animated.View
                    entering={FadeInDown.duration(500)}
                    style={styles.cardContainer}
                >
                    <LinearGradient
                        colors={[colors.slate[900], colors.slate[800]]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.walletCard}
                    >
                        <View style={styles.walletHeader}>
                            <View style={styles.momoLogo}>
                                <Ionicons name="phone-portrait-outline" size={16} color={colors.slate[400]} />
                                <Text style={styles.momoText}>Mobile Money</Text>
                            </View>
                            <View style={[styles.walletBadge, { backgroundColor: 'rgba(255,255,255,0.1)' }]}>
                                <Ionicons name="flame" size={14} color={colors.amber[400]} style={{ marginRight: 4 }} />
                                <Text style={styles.walletBadgeText}>{user.promiseStreak} day streak</Text>
                            </View>
                        </View>

                        <View style={styles.balanceContainer}>
                            <Text style={styles.walletLabel}>Total Balance</Text>
                            <Text style={styles.walletBalance}>
                                <Text style={styles.currency}>GH₵</Text>{user.currentBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                            </Text>
                        </View>

                        <View style={styles.walletStats}>
                            <View style={styles.walletStat}>
                                <View style={styles.statIcon}>
                                    <Ionicons name="lock-closed" size={14} color={colors.emerald[400]} />
                                </View>
                                <View>
                                    <Text style={styles.walletStatValue}>
                                        GH₵{protectedAmt.toLocaleString()}
                                    </Text>
                                    <Text style={styles.walletStatLabel}>Protected</Text>
                                </View>
                            </View>
                            <View style={styles.walletDivider} />
                            <View style={styles.walletStat}>
                                <View style={styles.statIcon}>
                                    <Ionicons name="shield-checkmark" size={14} color={getRiskColor()} />
                                </View>
                                <View>
                                    <Text style={[styles.walletStatValue, { color: getRiskColor() }]}>
                                        {riskLevel}
                                    </Text>
                                    <Text style={styles.walletStatLabel}>Risk Level</Text>
                                </View>
                            </View>
                        </View>
                    </LinearGradient>
                </Animated.View>

                {/* Quick Actions */}
                <Animated.View
                    style={styles.quickActions}
                    entering={FadeInUp.delay(100).duration(500)}
                >
                    <QuickActionButton icon="bar-chart" label="Activity" onPress={() => router.push('/(tabs)/expenses')} />
                    <QuickActionButton icon="shield-checkmark" label="Protection" onPress={() => router.push('/(tabs)/savings')} />
                </Animated.View>

                {/* Free Balance / Buffer Card */}
                <Animated.View
                    style={styles.budgetCard}
                    entering={FadeInUp.delay(200).duration(500)}
                >
                    <View style={styles.budgetHeader}>
                        <View style={{ flex: 1, marginRight: 8 }}>
                            <Text style={styles.cardTitle}>Free Balance</Text>
                            <Text style={styles.bufferHelper}>(Safe to Spend)</Text>
                            <Text style={styles.bufferLimit}>Buff: GH₵{Math.round(buffer)}</Text>
                        </View>
                        <Text style={[
                            styles.budgetPercent,
                            { color: getRiskColor() }
                        ]}>
                            GH₵{Math.max(freeAmt, 0).toLocaleString()}
                        </Text>
                    </View>

                    <View style={styles.progressBar}>
                        <View
                            style={[
                                styles.progressFill,
                                {
                                    width: `${Math.min((freeAmt / user.currentBalance) * 100, 100)}%`,
                                    backgroundColor: getRiskColor()
                                },
                            ]}
                        />
                    </View>
                </Animated.View>

                {/* Recent Transactions */}
                <Animated.View
                    style={styles.activitySection}
                    entering={FadeInUp.delay(300).duration(500)}
                >
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Recent Activity</Text>
                        <TouchableOpacity onPress={() => router.push('/(tabs)/expenses')}>
                            <Text style={styles.seeAllButton}>See All</Text>
                        </TouchableOpacity>
                    </View>

                    {transactions.slice(0, 4).map((tx, index) => (
                        <Animated.View
                            key={tx.id}
                            style={styles.transactionItem}
                            entering={FadeIn.delay(400 + index * 100).duration(400)}
                        >
                            <View style={[
                                styles.txIcon,
                                tx.type === 'INCOME' && styles.txIconIncome,
                                tx.category === 'PROTECTED' && styles.txIconSavings,
                            ]}>
                                <Ionicons
                                    name={getCategoryInfo(tx.category).icon}
                                    size={24}
                                    color={
                                        tx.type === 'INCOME' ? colors.emerald[600] :
                                            tx.category === 'PROTECTED' ? colors.purple[600] :
                                                colors.slate[600]
                                    }
                                />
                            </View>
                            <View style={styles.txInfo}>
                                <Text style={styles.txDescription}>{tx.description}</Text>
                                <Text style={styles.txTime}>
                                    {new Date(tx.timestamp).toLocaleDateString(undefined, {
                                        month: 'short',
                                        day: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}
                                </Text>
                            </View>
                            <Text style={[
                                styles.txAmount,
                                tx.type === 'INCOME' && styles.txAmountPositive,
                            ]}>
                                {tx.type === 'INCOME' ? '+' : '-'}GH₵{tx.amount.toLocaleString()}
                            </Text>
                        </Animated.View>
                    ))}
                </Animated.View>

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
        paddingTop: Constants.statusBarHeight + 20,
        paddingBottom: 20,
        backgroundColor: colors.white,
    },
    greeting: {
        fontSize: 14,
        color: colors.slate[500],
        marginBottom: 4,
        fontFamily: 'System',
    },
    userName: {
        fontSize: 24,
        fontWeight: '800',
        color: colors.slate[900],
        letterSpacing: -0.5,
    },
    notificationButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: colors.slate[50],
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: colors.slate[200],
    },
    notificationIcon: {
        fontSize: 22,
    },
    notificationBadge: {
        position: 'absolute',
        top: 10,
        right: 12,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.rose[500],
        borderWidth: 1.5,
        borderColor: colors.white,
    },
    scrollContent: {
        paddingBottom: 100,
    },

    // Wallet Card (Premium)
    cardContainer: {
        marginHorizontal: 20,
        marginTop: 10,
        borderRadius: 24,
        shadowColor: colors.slate[900],
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 20,
        elevation: 10,
    },
    walletCard: {
        padding: 24,
        borderRadius: 24,
    },
    walletHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    momoLogo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingVertical: 6,
        paddingHorizontal: 12,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 12,
    },
    momoLogoText: {
        fontSize: 20,
    },
    momoText: {
        color: colors.slate[300],
        fontWeight: '600',
        fontSize: 12,
    },
    walletBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 12,
    },
    walletBadgeText: {
        fontSize: 12,
        fontWeight: '700',
        color: colors.emerald[300],
    },
    balanceContainer: {
        marginBottom: 24,
    },
    walletLabel: {
        fontSize: 14,
        color: colors.slate[400],
        marginBottom: 4,
    },
    walletBalance: {
        fontSize: 36,
        fontWeight: '900',
        color: colors.white,
        letterSpacing: -1,
    },
    currency: {
        fontSize: 20,
        fontWeight: '700',
        color: colors.slate[400],
    },
    walletStats: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: 20,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.1)',
    },
    walletStat: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    statIcon: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: 'rgba(255,255,255,0.1)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    walletStatValue: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.white,
    },
    walletStatLabel: {
        fontSize: 12,
        color: colors.slate[400],
        marginTop: 2,
    },
    walletDivider: {
        width: 1,
        height: 30,
        backgroundColor: 'rgba(255,255,255,0.1)',
        marginHorizontal: 16,
    },

    // Quick Actions
    quickActions: {
        flexDirection: 'row',
        marginHorizontal: 20,
        marginTop: 24,
        gap: 12,
    },
    actionButton: {
        flex: 1,
        backgroundColor: colors.white,
        padding: 16,
        borderRadius: 20,
        alignItems: 'center',
        gap: 8,
        shadowColor: colors.slate[200],
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 2,
    },
    actionIcon: {
        width: 48,
        height: 48,
        borderRadius: 16,
        backgroundColor: colors.slate[50],
        alignItems: 'center',
        justifyContent: 'center',
    },
    actionLabel: {
        fontSize: 13,
        fontWeight: '600',
        color: colors.slate[700],
    },

    // Budget Card
    budgetCard: {
        marginHorizontal: 20,
        marginTop: 24,
        backgroundColor: colors.white,
        borderRadius: 24,
        padding: 24,
        shadowColor: colors.slate[200],
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 2,
    },
    budgetHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 16,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: '800',
        color: colors.slate[900],
        marginBottom: 4,
    },
    bufferLimit: {
        fontSize: 13,
        color: colors.slate[400],
        fontWeight: '500',
    },
    budgetPercent: {
        fontSize: 18,
        fontWeight: '800',
    },
    budgetPercentWarning: {
        color: colors.amber[600],
    },
    budgetPercentDanger: {
        color: colors.red[600],
    },
    progressBar: {
        height: 12,
        backgroundColor: colors.slate[100],
        borderRadius: 6,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        borderRadius: 6,
    },
    progressFillWarning: {
        backgroundColor: colors.amber[500],
    },
    progressFillDanger: {
        backgroundColor: colors.red[500],
    },
    budgetDetails: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    budgetText: {
        fontSize: 13,
        color: colors.slate[500],
        fontWeight: '500',
    },
    warningBadge: {
        backgroundColor: colors.amber[100],
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: borderRadius.full,
    },
    warningText: {
        fontSize: 11,
        fontWeight: '700',
        color: colors.amber[700],
    },
    warningCard: {
        backgroundColor: colors.red[50],
        borderRadius: borderRadius.xl,
        padding: 16,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: colors.red[200],
    },
    warningCardTitle: {
        fontSize: 14,
        fontWeight: '800',
        color: colors.red[700],
        marginBottom: 12,
    },
    warningItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingVertical: 6,
    },
    warningItemIcon: {
        fontSize: 18,
    },
    warningItemText: {
        fontSize: 13,
        color: colors.red[600],
        fontWeight: '500',
        flex: 1,
    },

    // Activity Section
    activitySection: {
        marginTop: 32,
        paddingHorizontal: 20,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: colors.slate[900],
    },
    seeAllButton: {
        color: colors.emerald[600],
    },
    transactionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.white,
        borderRadius: borderRadius.xl,
        padding: 16,
        marginBottom: 12,
        ...shadows.sm,
    },
    txIcon: {
        width: 48,
        height: 48,
        borderRadius: 16,
        backgroundColor: colors.slate[100],
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 14,
    },
    txIconIncome: {
        backgroundColor: colors.emerald[100],
    },
    txIconSavings: {
        backgroundColor: colors.slate[900],
    },
    txIconText: {
        fontSize: 20,
    },
    txInfo: {
        flex: 1,
    },
    txDescription: {
        fontSize: 14,
        fontWeight: '700',
        color: colors.slate[900],
        marginBottom: 4,
    },
    txTime: {
        fontSize: 12,
        color: colors.slate[400],
        fontWeight: '500',
    },
    txAmount: {
        fontSize: 15,
        fontWeight: '800',
        color: colors.slate[900],
    },
    txAmountPositive: {
        color: colors.emerald[600],
    },
});
