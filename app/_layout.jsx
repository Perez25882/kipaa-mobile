import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import Animated, {
    FadeIn,
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    withRepeat,
    withTiming,
} from 'react-native-reanimated';
import { colors } from '../constants/theme';

export default function RootLayout() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2200);
        return () => clearTimeout(timer);
    }, []);

    if (isLoading) {
        return <SplashScreen />;
    }

    return (
        <>
            <StatusBar style="light" />
            <Stack
                screenOptions={{
                    headerShown: false,
                    animation: 'slide_from_right',
                    contentStyle: { backgroundColor: colors.slate[50] },
                }}
            >
                <Stack.Screen name="(auth)" options={{ animation: 'fade' }} />
                <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
            </Stack>
        </>
    );
}

function SplashScreen() {
    const scale = useSharedValue(0.8);
    const opacity = useSharedValue(0);
    const loadingWidth = useSharedValue(0);

    useEffect(() => {
        scale.value = withSpring(1, { damping: 15 });
        opacity.value = withTiming(1, { duration: 500 });
        loadingWidth.value = withRepeat(
            withTiming(100, { duration: 2000 }),
            -1,
            false
        );
    }, []);

    const logoStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
        opacity: opacity.value,
    }));

    const loadingStyle = useAnimatedStyle(() => ({
        width: `${loadingWidth.value}%`,
    }));

    return (
        <View style={styles.splashContainer}>
            <StatusBar style="light" />

            <Animated.View style={[styles.logoContainer, logoStyle]}>
                <View style={styles.logoGlow} />
                <Image
                    source={require('../assets/logo.png')}
                    style={styles.logoImage}
                    resizeMode="contain"
                />
            </Animated.View>

            <Animated.Text
                style={styles.brandName}
                entering={FadeIn.delay(300).duration(500)}
            >
                Kipaa
            </Animated.Text>

            <Animated.Text
                style={styles.tagline}
                entering={FadeIn.delay(500).duration(500)}
            >
                Your Trusted Financial Guardian
            </Animated.Text>

            <View style={styles.loadingContainer}>
                <View style={styles.loadingTrack}>
                    <Animated.View style={[styles.loadingBar, loadingStyle]} />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    splashContainer: {
        flex: 1,
        backgroundColor: colors.slate[900],
        alignItems: 'center',
        justifyContent: 'center',
        padding: 32,
    },
    logoContainer: {
        position: 'relative',
        marginBottom: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoGlow: {
        position: 'absolute',
        width: 160,
        height: 160,
        backgroundColor: colors.emerald[500],
        borderRadius: 80,
        opacity: 0.15,
    },
    logoImage: {
        width: 120,
        height: 120,
    },
    brandName: {
        fontSize: 36,
        fontWeight: '900',
        color: colors.white,
        letterSpacing: -1,
        marginBottom: 8,
    },
    tagline: {
        fontSize: 12,
        fontWeight: '600',
        color: colors.slate[400],
        letterSpacing: 1.5,
        textTransform: 'uppercase',
        marginTop: 4,
    },
    loadingContainer: {
        position: 'absolute',
        bottom: 80,
        width: '60%',
    },
    loadingTrack: {
        height: 4,
        backgroundColor: colors.slate[800],
        borderRadius: 2,
        overflow: 'hidden',
    },
    loadingBar: {
        height: '100%',
        backgroundColor: colors.emerald[500],
        borderRadius: 2,
    },
});
