import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    Switch,
    Alert,
} from 'react-native';
import { router } from 'expo-router';
import Animated, { FadeIn } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { colors, borderRadius, shadows } from '../../constants/theme';
import { useAppStore } from '../../store/useAppStore';

function SettingsSection({ title, icon, expanded, onToggle, children }) {
    return (
        <View style={styles.sectionContainer}>
            <TouchableOpacity style={styles.sectionHeader} onPress={onToggle}>
                <View style={styles.sectionLeft}>
                    <Text style={styles.sectionIcon}>{icon}</Text>
                    <Text style={styles.sectionTitle}>{title}</Text>
                </View>
                <Text style={styles.sectionArrow}>{expanded ? '▼' : '▶'}</Text>
            </TouchableOpacity>
            {expanded && (
                <Animated.View style={styles.sectionContent} entering={FadeIn.duration(200)}>
                    {children}
                </Animated.View>
            )}
        </View>
    );
}

function SettingsToggle({ label, value, onToggle }) {
    return (
        <View style={styles.toggleRow}>
            <Text style={styles.toggleLabel}>{label}</Text>
            <Switch
                value={value}
                onValueChange={onToggle}
                trackColor={{ false: colors.slate[200], true: colors.emerald[400] }}
                thumbColor={colors.white}
            />
        </View>
    );
}

function MenuItem({ icon, label, onPress }) {
    return (
        <TouchableOpacity style={styles.menuItem} onPress={onPress}>
            <Text style={styles.menuIcon}>{icon}</Text>
            <Text style={styles.menuLabel}>{label}</Text>
            <Text style={styles.menuArrow}>▶</Text>
        </TouchableOpacity>
    );
}

export default function SettingsScreen() {
    const user = useAppStore((state) => state.user);
    const settings = useAppStore((state) => state.settings);
    const updateSettings = useAppStore((state) => state.updateSettings);
    const setAuthenticated = useAppStore((state) => state.setAuthenticated);

    const [expandedSection, setExpandedSection] = useState(null);

    const toggleSection = (section) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        setExpandedSection(expandedSection === section ? null : section);
    };

    const handleToggle = (path, value) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        const [section, key] = path.split('.');
        updateSettings({
            [section]: { [key]: value }
        });
    };

    const handleLogout = () => {
        Alert.alert(
            'Logout',
            'Are you sure you want to logout?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Logout',
                    style: 'destructive',
                    onPress: () => {
                        setAuthenticated(false);
                        router.replace('/(auth)/login');
                    }
                },
            ]
        );
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.title}>Settings ⚙️</Text>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Profile Card */}
                <Animated.View
                    style={styles.profileCard}
                    entering={FadeIn.duration(500)}
                >
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>{user.name.charAt(0)}</Text>
                    </View>
                    <View style={styles.profileInfo}>
                        <Text style={styles.profileName}>{user.name}</Text>
                        <Text style={styles.profilePhone}>{user.phone}</Text>
                    </View>
                    <View style={styles.disciplineBadge}>
                        <Text style={styles.disciplineText}>💪 {user.disciplineScore}%</Text>
                    </View>
                </Animated.View>

                {/* Stats Grid */}
                <View style={styles.statsGrid}>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{user.streak}</Text>
                        <Text style={styles.statLabel}>Day Streak</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>₵{(user.savingsBalance / 1000).toFixed(1)}k</Text>
                        <Text style={styles.statLabel}>Saved</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{user.disciplineScore}%</Text>
                        <Text style={styles.statLabel}>Discipline</Text>
                    </View>
                </View>

                {/* Notifications Section */}
                <SettingsSection
                    title="Notifications"
                    icon="🔔"
                    expanded={expandedSection === 'notifications'}
                    onToggle={() => toggleSection('notifications')}
                >
                    <SettingsToggle
                        label="Transaction Alerts"
                        value={settings.notifications?.transactionAlerts ?? true}
                        onToggle={(v) => handleToggle('notifications.transactionAlerts', v)}
                    />
                    <SettingsToggle
                        label="Spending Warnings"
                        value={settings.notifications?.spendingWarnings ?? true}
                        onToggle={(v) => handleToggle('notifications.spendingWarnings', v)}
                    />
                    <SettingsToggle
                        label="Savings Reminders"
                        value={settings.notifications?.savingsReminders ?? true}
                        onToggle={(v) => handleToggle('notifications.savingsReminders', v)}
                    />
                    <SettingsToggle
                        label="Weekly Reports"
                        value={settings.notifications?.weeklyReports ?? true}
                        onToggle={(v) => handleToggle('notifications.weeklyReports', v)}
                    />
                </SettingsSection>

                {/* Security Section */}
                <SettingsSection
                    title="Security"
                    icon="🔐"
                    expanded={expandedSection === 'security'}
                    onToggle={() => toggleSection('security')}
                >
                    <SettingsToggle
                        label="Biometric Login"
                        value={settings.security?.biometricEnabled ?? false}
                        onToggle={(v) => handleToggle('security.biometricEnabled', v)}
                    />
                    <SettingsToggle
                        label="PIN Required"
                        value={settings.security?.pinRequired ?? true}
                        onToggle={(v) => handleToggle('security.pinRequired', v)}
                    />
                </SettingsSection>

                {/* Budget Section */}
                <SettingsSection
                    title="Budget Limits"
                    icon="💰"
                    expanded={expandedSection === 'budget'}
                    onToggle={() => toggleSection('budget')}
                >
                    <View style={styles.limitRow}>
                        <Text style={styles.limitLabel}>Daily Limit</Text>
                        <Text style={styles.limitValue}>GH₵{settings.budget?.dailyLimit ?? 150}</Text>
                    </View>
                    <View style={styles.limitRow}>
                        <Text style={styles.limitLabel}>Weekly Limit</Text>
                        <Text style={styles.limitValue}>GH₵{settings.budget?.weeklyLimit ?? 800}</Text>
                    </View>
                    <View style={styles.limitRow}>
                        <Text style={styles.limitLabel}>Monthly Limit</Text>
                        <Text style={styles.limitValue}>GH₵{settings.budget?.monthlyLimit ?? 2500}</Text>
                    </View>
                </SettingsSection>

                {/* Menu Items */}
                <View style={styles.menuSection}>
                    <MenuItem icon="❓" label="Help & Support" onPress={() => { }} />
                    <MenuItem icon="📄" label="Terms & Privacy" onPress={() => { }} />
                    <MenuItem icon="⭐" label="Rate Kipaa" onPress={() => { }} />
                    <MenuItem icon="📤" label="Share with Friends" onPress={() => { }} />
                </View>

                {/* Logout */}
                <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                    <Text style={styles.logoutText}>Log Out</Text>
                </TouchableOpacity>

                <Text style={styles.version}>Version 1.0.0</Text>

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
    },
    title: {
        fontSize: 28,
        fontWeight: '900',
        color: colors.slate[900],
        letterSpacing: -0.5,
    },
    scrollContent: {
        padding: 20,
    },
    profileCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.white,
        borderRadius: borderRadius['2xl'],
        padding: 20,
        marginBottom: 16,
        ...shadows.sm,
    },
    avatar: {
        width: 60,
        height: 60,
        borderRadius: 20,
        backgroundColor: colors.emerald[500],
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    avatarText: {
        fontSize: 24,
        fontWeight: '900',
        color: colors.white,
    },
    profileInfo: {
        flex: 1,
    },
    profileName: {
        fontSize: 18,
        fontWeight: '800',
        color: colors.slate[900],
        marginBottom: 4,
    },
    profilePhone: {
        fontSize: 14,
        color: colors.slate[500],
        fontWeight: '500',
    },
    disciplineBadge: {
        backgroundColor: colors.emerald[100],
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: borderRadius.full,
    },
    disciplineText: {
        fontSize: 12,
        fontWeight: '800',
        color: colors.emerald[700],
    },
    statsGrid: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 20,
    },
    statItem: {
        flex: 1,
        backgroundColor: colors.white,
        borderRadius: borderRadius.xl,
        padding: 16,
        alignItems: 'center',
        ...shadows.sm,
    },
    statValue: {
        fontSize: 20,
        fontWeight: '900',
        color: colors.slate[900],
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 11,
        color: colors.slate[500],
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    sectionContainer: {
        backgroundColor: colors.white,
        borderRadius: borderRadius.xl,
        marginBottom: 12,
        overflow: 'hidden',
        ...shadows.sm,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 18,
    },
    sectionLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
    },
    sectionIcon: {
        fontSize: 22,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.slate[900],
    },
    sectionArrow: {
        fontSize: 12,
        color: colors.slate[400],
    },
    sectionContent: {
        paddingHorizontal: 18,
        paddingBottom: 18,
        borderTopWidth: 1,
        borderTopColor: colors.slate[100],
        paddingTop: 12,
    },
    toggleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 12,
    },
    toggleLabel: {
        fontSize: 14,
        color: colors.slate[700],
        fontWeight: '500',
    },
    limitRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 12,
    },
    limitLabel: {
        fontSize: 14,
        color: colors.slate[700],
        fontWeight: '500',
    },
    limitValue: {
        fontSize: 14,
        color: colors.slate[900],
        fontWeight: '700',
    },
    menuSection: {
        backgroundColor: colors.white,
        borderRadius: borderRadius.xl,
        marginBottom: 20,
        overflow: 'hidden',
        ...shadows.sm,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 18,
        borderBottomWidth: 1,
        borderBottomColor: colors.slate[100],
    },
    menuIcon: {
        fontSize: 20,
        marginRight: 14,
    },
    menuLabel: {
        flex: 1,
        fontSize: 15,
        color: colors.slate[700],
        fontWeight: '600',
    },
    menuArrow: {
        fontSize: 10,
        color: colors.slate[400],
    },
    logoutButton: {
        backgroundColor: colors.red[50],
        borderRadius: borderRadius.xl,
        padding: 18,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.red[200],
        marginBottom: 16,
    },
    logoutText: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.red[600],
    },
    version: {
        textAlign: 'center',
        fontSize: 12,
        color: colors.slate[400],
        fontWeight: '500',
    },
});
