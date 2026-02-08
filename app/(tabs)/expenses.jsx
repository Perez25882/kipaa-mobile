import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { colors, borderRadius, shadows, SPENDING_CATEGORIES } from '../../constants/theme';
import { useAppStore } from '../../store/useAppStore';
import { transactionApi } from '../../services/api/transaction';

export default function ExpensesScreen() {
    const transactions = useAppStore((state) => state.transactions);
    const [filter, setFilter] = useState('ALL');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Load initial data from API
        const loadData = async () => {
            setLoading(true);
            try {
                await transactionApi.fetchTransactions();
                // In a real app, we'd sync this to the store
            } catch (error) {
                console.error('Failed to load transactions', error);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    const filteredTransactions = filter === 'ALL'
        ? transactions
        : transactions.filter(tx => tx.category === filter);

    const getCategoryInfo = (category) => {
        return SPENDING_CATEGORIES[category] || SPENDING_CATEGORIES.OTHER;
    };

    const getTypeIcon = (type, category) => {
        if (type === 'INCOME') return 'arrow-down';
        if (type === 'SAVINGS') return 'shield-checkmark';
        return getCategoryInfo(category).icon;
    };

    const formatDate = (timestamp) => {
        const date = new Date(timestamp);
        return date.toLocaleDateString(undefined, {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.title}>Activity</Text>
                    <Text style={styles.subtitle}>Recent transactions</Text>
                </View>
            </View>

            {/* Filter Tabs */}
            <View style={styles.filterContainer}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.filterContent}
                >
                    <TouchableOpacity
                        style={[styles.filterTab, filter === 'ALL' && styles.filterTabActive]}
                        onPress={() => setFilter('ALL')}
                    >
                        <Text style={[styles.filterText, filter === 'ALL' && styles.filterTextActive]}>
                            All
                        </Text>
                    </TouchableOpacity>
                    {Object.entries(SPENDING_CATEGORIES).map(([key, cat]) => (
                        <TouchableOpacity
                            key={key}
                            style={[styles.filterTab, filter === key && styles.filterTabActive]}
                            onPress={() => setFilter(key)}
                        >
                            <Ionicons
                                name={cat.icon}
                                size={14}
                                color={filter === key ? colors.white : colors.slate[500]}
                                style={{ marginRight: 6 }}
                            />
                            <Text style={[styles.filterText, filter === key && styles.filterTextActive]}>
                                {cat.label.split(' ')[0]}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {loading && (
                    <View style={{ padding: 20 }}>
                        <ActivityIndicator size="small" color={colors.slate[400]} />
                    </View>
                )}

                {!loading && filteredTransactions.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Ionicons name="receipt-outline" size={64} color={colors.slate[300]} />
                        <Text style={styles.emptyTitle}>No activity yet</Text>
                        <Text style={styles.emptyText}>Transactions will appear here</Text>
                    </View>
                ) : (
                    filteredTransactions.map((tx, index) => {
                        const catInfo = getCategoryInfo(tx.category);
                        return (
                            <Animated.View
                                key={tx.id}
                                style={styles.transactionCard}
                                entering={FadeInUp.delay(index * 50).duration(400)}
                            >
                                <View style={[
                                    styles.txIcon,
                                    { backgroundColor: catInfo.color + '20' },
                                    tx.type === 'INCOME' && styles.txIconIncome,
                                    tx.type === 'SAVINGS' && styles.txIconSavings,
                                ]}>
                                    <Ionicons
                                        name={getTypeIcon(tx.type, tx.category)}
                                        size={20}
                                        color={tx.type === 'INCOME' ? colors.emerald[600] : tx.type === 'SAVINGS' ? colors.blue[600] : catInfo.color}
                                    />
                                </View>

                                <View style={styles.txInfo}>
                                    <Text style={styles.txDescription}>{tx.description}</Text>
                                    <View style={styles.txMeta}>
                                        <Text style={styles.txCategory}>{catInfo.label}</Text>
                                        <Text style={styles.txDot}>•</Text>
                                        <Text style={styles.txTime}>{formatDate(tx.timestamp)}</Text>
                                    </View>
                                </View>

                                <View style={styles.txAmountContainer}>
                                    <Text style={[
                                        styles.txAmount,
                                        tx.type === 'INCOME' && styles.txAmountPositive,
                                    ]}>
                                        {tx.type === 'INCOME' ? '+' : '-'}GH₵{tx.amount.toLocaleString()}
                                    </Text>
                                </View>
                            </Animated.View>
                        );
                    })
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
        borderBottomWidth: 1,
        borderBottomColor: colors.slate[100],
    },
    title: {
        fontSize: 24,
        fontWeight: '900',
        color: colors.slate[900],
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 13,
        fontWeight: '600',
        color: colors.slate[400],
    },
    filterContainer: {
        backgroundColor: colors.white,
        paddingVertical: 12,
        ...shadows.sm,
    },
    filterContent: {
        paddingHorizontal: 20,
        gap: 8,
    },
    filterTab: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: borderRadius.full,
        backgroundColor: colors.slate[50],
        borderWidth: 1,
        borderColor: colors.slate[200],
    },
    filterTabActive: {
        backgroundColor: colors.slate[900],
        borderColor: colors.slate[900],
    },
    filterText: {
        fontSize: 13,
        fontWeight: '600',
        color: colors.slate[600],
    },
    filterTextActive: {
        color: colors.white,
    },
    scrollContent: {
        padding: 20,
    },
    emptyState: {
        alignItems: 'center',
        padding: 40,
        marginTop: 40,
    },
    emptyTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.slate[900],
        marginTop: 16,
        marginBottom: 8,
    },
    emptyText: {
        fontSize: 14,
        color: colors.slate[500],
        textAlign: 'center',
    },
    transactionCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.white,
        borderRadius: borderRadius.xl,
        padding: 16,
        marginBottom: 12,
        ...shadows.sm,
    },
    txIcon: {
        width: 44,
        height: 44,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 14,
    },
    txIconIncome: {
        backgroundColor: colors.emerald[50],
    },
    txIconSavings: {
        backgroundColor: colors.blue[50],
    },
    txInfo: {
        flex: 1,
    },
    txDescription: {
        fontSize: 15,
        fontWeight: '700',
        color: colors.slate[900],
        marginBottom: 4,
    },
    txMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    txCategory: {
        fontSize: 12,
        fontWeight: '600',
        color: colors.slate[500],
    },
    txDot: {
        fontSize: 12,
        color: colors.slate[300],
    },
    txTime: {
        fontSize: 12,
        color: colors.slate[400],
    },
    txAmountContainer: {
        alignItems: 'flex-end',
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
