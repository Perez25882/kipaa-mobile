import { Tabs } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/theme';

function TabIcon({ icon, focused, label }) {
    return (
        <View style={[styles.tabItem, focused && styles.tabItemActive]}>
            <Ionicons
                name={focused ? icon : `${icon}-outline`}
                size={28}
                color={focused ? colors.white : colors.slate[500]}
            />
        </View>
    );
}

export default function TabsLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: styles.tabBar,
                tabBarShowLabel: false,
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ focused }) => (
                        <TabIcon icon="home" focused={focused} label="Home" />
                    ),
                }}
            />
            <Tabs.Screen
                name="savings"
                options={{
                    title: 'Savings',
                    tabBarIcon: ({ focused }) => (
                        <TabIcon icon="shield-checkmark" focused={focused} label="Protect" />
                    ),
                }}
            />
            <Tabs.Screen
                name="insights"
                options={{
                    title: 'Insights',
                    tabBarIcon: ({ focused }) => (
                        <TabIcon icon="pie-chart" focused={focused} label="Insights" />
                    ),
                }}
            />
            <Tabs.Screen
                name="expenses"
                options={{
                    title: 'Expenses',
                    tabBarIcon: ({ focused }) => (
                        <TabIcon icon="list" focused={focused} label="Activity" />
                    ),
                }}
            />
            <Tabs.Screen
                name="settings"
                options={{
                    title: 'Settings',
                    tabBarIcon: ({ focused }) => (
                        <TabIcon icon="settings" focused={focused} label="Settings" />
                    ),
                }}
            />
        </Tabs>
    );
}

const styles = StyleSheet.create({
    tabBar: {
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 20,
        height: 64,
        backgroundColor: colors.slate[900],
        borderRadius: 32,
        borderTopWidth: 0,
        shadowColor: colors.slate[900],
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 12,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.slate[800],
    },
    tabItem: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    tabItemActive: {
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
});
