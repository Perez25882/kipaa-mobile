import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
    FadeIn,
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    withSequence,
    withDelay,
} from 'react-native-reanimated';
import { colors, borderRadius } from '../../constants/theme';

/**
 * StreakIndicator - Shows discipline streak in a compact badge
 * Animates on milestone achievements
 */
export default function StreakIndicator({
    streak = 0,
    compact = false,
    showCelebration = false,
}) {
    const scale = useSharedValue(1);
    const rotation = useSharedValue(0);

    // Celebrate on milestones (every 7 days)
    useEffect(() => {
        if (showCelebration || (streak > 0 && streak % 7 === 0)) {
            scale.value = withSequence(
                withSpring(1.2, { damping: 4 }),
                withSpring(1, { damping: 6 })
            );
            rotation.value = withSequence(
                withSpring(10),
                withSpring(-10),
                withSpring(0)
            );
        }
    }, [streak, showCelebration]);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [
            { scale: scale.value },
            { rotate: `${rotation.value}deg` },
        ],
    }));

    const getStreakEmoji = () => {
        if (streak >= 30) return '🏆';
        if (streak >= 14) return '⭐';
        if (streak >= 7) return '🔥';
        if (streak >= 3) return '💪';
        return '✨';
    };

    const getStreakMessage = () => {
        if (streak >= 30) return 'Champion!';
        if (streak >= 14) return 'Amazing!';
        if (streak >= 7) return 'On fire!';
        if (streak >= 3) return 'Keep going!';
        if (streak > 0) return 'Building up';
        return 'Start today';
    };

    if (compact) {
        return (
            <Animated.View style={[styles.compactContainer, animatedStyle]}>
                <Text style={styles.compactEmoji}>{getStreakEmoji()}</Text>
                <Text style={styles.compactStreak}>{streak}</Text>
            </Animated.View>
        );
    }

    return (
        <Animated.View
            style={[styles.container, animatedStyle]}
            entering={FadeIn.duration(400)}
        >
            <View style={styles.iconContainer}>
                <Text style={styles.emoji}>{getStreakEmoji()}</Text>
            </View>
            <View style={styles.info}>
                <Text style={styles.streakNumber}>{streak} days</Text>
                <Text style={styles.streakMessage}>{getStreakMessage()}</Text>
            </View>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.emerald[50],
        borderRadius: borderRadius.xl,
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderWidth: 1,
        borderColor: colors.emerald[200],
    },
    iconContainer: {
        width: 36,
        height: 36,
        borderRadius: 12,
        backgroundColor: colors.emerald[100],
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
    },
    emoji: {
        fontSize: 18,
    },
    info: {
        flex: 1,
    },
    streakNumber: {
        fontSize: 14,
        fontWeight: '800',
        color: colors.emerald[700],
    },
    streakMessage: {
        fontSize: 11,
        color: colors.emerald[600],
        fontWeight: '500',
    },
    // Compact styles
    compactContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.emerald[100],
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: borderRadius.full,
        gap: 4,
    },
    compactEmoji: {
        fontSize: 14,
    },
    compactStreak: {
        fontSize: 13,
        fontWeight: '800',
        color: colors.emerald[700],
    },
});
