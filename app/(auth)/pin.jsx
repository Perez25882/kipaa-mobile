import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import Animated, {
    FadeIn,
    FadeInDown,
    useSharedValue,
    useAnimatedStyle,
    withSequence,
    withTiming,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import * as LocalAuthentication from 'expo-local-authentication';
import { colors } from '../../constants/theme';
import { useAppStore } from '../../store/useAppStore';

export default function PINScreen() {
    const params = useLocalSearchParams();
    const mode = params.mode || 'create';

    const [pin, setPin] = useState('');
    const [confirmPin, setConfirmPin] = useState('');
    const [error, setError] = useState('');
    const [isConfirmStep, setIsConfirmStep] = useState(false);
    const shake = useSharedValue(0);
    const setAuthenticated = useAppStore((state) => state.setAuthenticated);

    const handleNumberPress = (num) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

        if (isConfirmStep) {
            if (confirmPin.length < 4) {
                const newPin = confirmPin + num;
                setConfirmPin(newPin);
                setError('');

                if (newPin.length === 4) {
                    validateConfirmPin(newPin);
                }
            }
        } else {
            if (pin.length < 4) {
                const newPin = pin + num;
                setPin(newPin);
                setError('');

                if (newPin.length === 4) {
                    handlePinComplete(newPin);
                }
            }
        }
    };

    const handleDelete = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        if (isConfirmStep) {
            setConfirmPin(prev => prev.slice(0, -1));
        } else {
            setPin(prev => prev.slice(0, -1));
        }
        setError('');
    };

    const handlePinComplete = async (enteredPin) => {
        if (mode === 'create') {
            setIsConfirmStep(true);
        } else if (mode === 'login') {
            await new Promise(resolve => setTimeout(resolve, 500));
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            setAuthenticated(true);
            router.replace('/(tabs)');
        }
    };

    const validateConfirmPin = async (enteredConfirmPin) => {
        await new Promise(resolve => setTimeout(resolve, 300));

        if (enteredConfirmPin === pin) {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            setAuthenticated(true);
            router.replace('/(tabs)');
        } else {
            triggerError("PINs don't match. Try again.");
            setConfirmPin('');
        }
    };

    const triggerError = (message) => {
        setError(message);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        shake.value = withSequence(
            withTiming(-10, { duration: 50 }),
            withTiming(10, { duration: 50 }),
            withTiming(-10, { duration: 50 }),
            withTiming(10, { duration: 50 }),
            withTiming(0, { duration: 50 }),
        );
    };

    const handleBiometric = async () => {
        const hasHardware = await LocalAuthentication.hasHardwareAsync();
        const isEnrolled = await LocalAuthentication.isEnrolledAsync();

        if (hasHardware && isEnrolled) {
            const result = await LocalAuthentication.authenticateAsync({
                promptMessage: 'Login to Kipaa',
                fallbackLabel: 'Use PIN',
            });

            if (result.success) {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                setAuthenticated(true);
                router.replace('/(tabs)');
            }
        }
    };

    const shakeStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: shake.value }],
    }));

    const currentPin = isConfirmStep ? confirmPin : pin;
    const title = mode === 'create'
        ? (isConfirmStep ? 'Confirm your PIN' : 'Create a PIN')
        : 'Enter your PIN';
    const subtitle = mode === 'create'
        ? (isConfirmStep ? 'Enter the same PIN again' : 'This secures your account')
        : 'Welcome back!';

    return (
        <View style={styles.container}>
            {(mode === 'login' || (mode === 'create' && !isConfirmStep)) && (
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => router.back()}
                >
                    <Text style={styles.backIcon}>←</Text>
                </TouchableOpacity>
            )}

            <Animated.View
                style={styles.header}
                entering={FadeInDown.duration(500)}
            >
                <View style={styles.iconBox}>
                    <Text style={styles.iconText}>🔐</Text>
                </View>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.subtitle}>{subtitle}</Text>
            </Animated.View>

            <Animated.View style={[styles.dotsContainer, shakeStyle]}>
                {[0, 1, 2, 3].map((i) => (
                    <View
                        key={i}
                        style={[
                            styles.dot,
                            currentPin.length > i && styles.dotFilled,
                            error && styles.dotError,
                        ]}
                    />
                ))}
            </Animated.View>

            {error ? (
                <Animated.Text
                    style={styles.errorText}
                    entering={FadeIn.duration(300)}
                >
                    {error}
                </Animated.Text>
            ) : null}

            <View style={styles.keypad}>
                {[['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9'], ['bio', '0', 'del']].map((row, rowIndex) => (
                    <View key={rowIndex} style={styles.keypadRow}>
                        {row.map((key) => {
                            if (key === 'bio') {
                                return mode === 'login' ? (
                                    <TouchableOpacity
                                        key={key}
                                        style={styles.keypadButton}
                                        onPress={handleBiometric}
                                    >
                                        <Text style={styles.keypadIcon}>👆</Text>
                                    </TouchableOpacity>
                                ) : (
                                    <View key={key} style={styles.keypadButton} />
                                );
                            }

                            if (key === 'del') {
                                return (
                                    <TouchableOpacity
                                        key={key}
                                        style={styles.keypadButton}
                                        onPress={handleDelete}
                                    >
                                        <Text style={styles.keypadIcon}>⌫</Text>
                                    </TouchableOpacity>
                                );
                            }

                            return (
                                <TouchableOpacity
                                    key={key}
                                    style={styles.keypadButton}
                                    onPress={() => handleNumberPress(key)}
                                    activeOpacity={0.7}
                                >
                                    <Text style={styles.keypadNumber}>{key}</Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                ))}
            </View>

            {mode === 'login' && (
                <TouchableOpacity style={styles.forgotButton}>
                    <Text style={styles.forgotText}>Forgot PIN?</Text>
                </TouchableOpacity>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.slate[900],
        paddingTop: 60,
    },
    backButton: {
        position: 'absolute',
        top: 60,
        left: 24,
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: colors.slate[800],
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10,
    },
    backIcon: {
        fontSize: 20,
        color: colors.white,
        fontWeight: '600',
    },
    header: {
        alignItems: 'center',
        marginTop: 40,
        marginBottom: 48,
    },
    iconBox: {
        width: 80,
        height: 80,
        backgroundColor: colors.slate[800],
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 24,
        borderWidth: 1,
        borderColor: colors.slate[700],
    },
    iconText: {
        fontSize: 40,
    },
    title: {
        fontSize: 28,
        fontWeight: '900',
        color: colors.white,
        letterSpacing: -0.5,
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        color: colors.slate[400],
        fontWeight: '500',
    },
    dotsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 20,
        marginBottom: 24,
    },
    dot: {
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: colors.slate[700],
        borderWidth: 2,
        borderColor: colors.slate[600],
    },
    dotFilled: {
        backgroundColor: colors.emerald[500],
        borderColor: colors.emerald[500],
    },
    dotError: {
        backgroundColor: colors.red[500],
        borderColor: colors.red[500],
    },
    errorText: {
        color: colors.red[400],
        fontSize: 14,
        fontWeight: '600',
        textAlign: 'center',
        marginBottom: 16,
    },
    keypad: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 40,
        paddingBottom: 20,
    },
    keypadRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    keypadButton: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: colors.slate[800],
        alignItems: 'center',
        justifyContent: 'center',
    },
    keypadNumber: {
        fontSize: 32,
        fontWeight: '600',
        color: colors.white,
    },
    keypadIcon: {
        fontSize: 24,
    },
    forgotButton: {
        alignItems: 'center',
        paddingBottom: 40,
    },
    forgotText: {
        color: colors.emerald[400],
        fontSize: 14,
        fontWeight: '600',
    },
});
