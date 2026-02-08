import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, borderRadius, shadows } from '../constants/theme';
import { notificationApi } from '../services/api/notification';

export default function NotificationsScreen() {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadNotifications();
    }, []);

    const loadNotifications = async () => {
        try {
            const data = await notificationApi.fetchNotifications();
            setNotifications(data);
        } catch (error) {
            console.error('Failed to load notifications', error);
        } finally {
            setLoading(false);
        }
    };

    const handleMarkAsRead = async (id) => {
        await notificationApi.markAsRead(id);
        setNotifications(prev =>
            prev.map(n => n.id === id ? { ...n, read: true } : n)
        );
    };

    const formatDate = (timestamp) => {
        // Simple relative time format
        const diff = Date.now() - timestamp;
        const mins = Math.floor(diff / 60000);
        if (mins < 60) return `${mins}m ago`;
        const hours = Math.floor(mins / 60);
        if (hours < 24) return `${hours}h ago`;
        return new Date(timestamp).toLocaleDateString();
    };

    const renderItem = ({ item }) => (
        <TouchableOpacity
            style={[styles.card, !item.read && styles.unreadCard]}
            onPress={() => handleMarkAsRead(item.id)}
            activeOpacity={0.7}
        >
            <View style={[styles.iconContainer, !item.read && styles.unreadIcon]}>
                <Ionicons
                    name={item.title.includes('Warning') ? 'warning' : 'shield-checkmark'}
                    size={24}
                    color={item.title.includes('Warning') ? colors.amber[600] : colors.emerald[600]}
                />
            </View>
            <View style={styles.contentContainer}>
                <View style={styles.headerRow}>
                    <Text style={[styles.cardTitle, !item.read && styles.unreadText]}>{item.title}</Text>
                    <Text style={styles.timestamp}>{formatDate(item.timestamp)}</Text>
                </View>
                <Text style={styles.message}>{item.message}</Text>
            </View>
            {!item.read && <View style={styles.dot} />}
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={colors.slate[900]} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Notifications</Text>
                <View style={{ width: 40 }} />
            </View>

            {loading ? (
                <View style={styles.center}>
                    <ActivityIndicator size="large" color={colors.emerald[500]} />
                </View>
            ) : (
                <FlatList
                    data={notifications}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.listContent}
                    ListEmptyComponent={
                        <View style={styles.emptyState}>
                            <Ionicons name="notifications-off-outline" size={48} color={colors.slate[300]} />
                            <Text style={styles.emptyText}>No notifications yet</Text>
                        </View>
                    }
                />
            )}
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
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 20,
        backgroundColor: colors.white,
        borderBottomWidth: 1,
        borderBottomColor: colors.slate[100],
    },
    backButton: {
        padding: 8,
        borderRadius: borderRadius.full,
        backgroundColor: colors.slate[100],
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: colors.slate[900],
    },
    listContent: {
        padding: 20,
    },
    card: {
        flexDirection: 'row',
        backgroundColor: colors.white,
        padding: 16,
        borderRadius: borderRadius.xl,
        marginBottom: 12,
        alignItems: 'center',
        ...shadows.sm,
    },
    unreadCard: {
        backgroundColor: colors.white, // Keep white but maybe add border or different shadow
        borderLeftWidth: 4,
        borderLeftColor: colors.emerald[500],
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.slate[50],
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    unreadIcon: {
        backgroundColor: colors.emerald[50],
    },
    contentContainer: {
        flex: 1,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 4,
    },
    cardTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: colors.slate[900],
    },
    unreadText: {
        color: colors.slate[900],
    },
    timestamp: {
        fontSize: 12,
        color: colors.slate[400],
    },
    message: {
        fontSize: 13,
        color: colors.slate[600],
        lineHeight: 18,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.emerald[500],
        marginLeft: 8,
    },
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    emptyState: {
        alignItems: 'center',
        paddingTop: 60,
    },
    emptyText: {
        marginTop: 16,
        color: colors.slate[400],
        fontSize: 14,
    },
});
