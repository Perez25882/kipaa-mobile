import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { router } from 'expo-router';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { colors, borderRadius } from '../../constants/theme';
import { useAppStore } from '../../store/useAppStore';

export default function OTPScreen() {
    const [otp, setOtp] = useState(['', '', '', '']);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [resendTimer, setResendTimer] = useState(30);
    const inputRefs = useRef([]);
    const pendingPhone = useAppStore((state) => state.pendingPhone);

    useEffect(() => {
        if (resendTimer > 0) {
            const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [resendTimer]);

    const handleOtpChange = (value, index) => {
        if (value.length > 1) {
            const digits = value.replace(/\D/g, '').slice(0, 4);
            const newOtp = [...otp];
            digits.split('').forEach((digit, i) => {
                if (index + i < 4) newOtp[index + i] = digit;
            });
            setOtp(newOtp);
            const nextIndex = Math.min(index + digits.length, 3);
            inputRefs.current[nextIndex]?.focus();

            if (newOtp.every(d => d !== '')) {
                handleSubmit(newOtp.join(''));
            }
            return;
        }

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
        setError('');

        if (value && index < 3) {
            inputRefs.current[index + 1]?.focus();
        }

        if (value && index === 3 && newOtp.every(d => d !== '')) {
            handleSubmit(newOtp.join(''));
        }

        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    };

    const handleKeyPress = (e, index) => {
        if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleSubmit = async (code) => {
        setIsLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1500));

        if (code.length === 4) {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            router.push('/(auth)/onboarding');
        } else {
            setError('Invalid code. Please try again.');
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        }
        setIsLoading(false);
    };

    const handleResend = () => {
        if (resendTimer > 0) return;
        setResendTimer(30);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    };

    const maskedPhone = pendingPhone
        ? pendingPhone.slice(0, -4) + '****'
        : '+233 ** *** ****';

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <TouchableOpacity
                style={styles.backButton}
                onPress={() => router.back()}
            >
                <Text style={styles.backIcon}>←</Text>
            </TouchableOpacity>

            <View style={styles.content}>
                <Animated.View
                    style={styles.header}
                    entering={FadeInDown.duration(500)}
                >
                    <View style={styles.iconBox}>
                        <Text style={styles.iconText}>📱</Text>
                    </View>
                    <Text style={styles.title}>Verify your number</Text>
                    <Text style={styles.subtitle}>
                        We sent a code to {maskedPhone}
                    </Text>
                </Animated.View>

                <Animated.View
                    style={styles.otpContainer}
                    entering={FadeInUp.delay(200).duration(500)}
                >
                    {otp.map((digit, index) => (
                        <TextInput
                            key={index}
                            ref={(ref) => { inputRefs.current[index] = ref; }}
                            style={[
                                styles.otpInput,
                                digit && styles.otpInputFilled,
                                error && styles.otpInputError,
                            ]}
                            value={digit}
                            onChangeText={(value) => handleOtpChange(value, index)}
                            onKeyPress={(e) => handleKeyPress(e, index)}
                            keyboardType="number-pad"
                            maxLength={4}
                            selectTextOnFocus
                            autoFocus={index === 0}
                        />
                    ))}
                </Animated.View>

                {error ? (
                    <Animated.Text
                        style={styles.errorText}
                        entering={FadeInDown.duration(300)}
                    >
                        {error}
                    </Animated.Text>
                ) : null}

                {isLoading && (
                    <View style={styles.loadingDots}>
                        {[0, 1, 2].map((i) => (
                            <View key={i} style={styles.dot} />
                        ))}
                    </View>
                )}

                <View style={styles.resendContainer}>
                    <Text style={styles.resendText}>Didn't receive code?</Text>
                    <TouchableOpacity
                        onPress={handleResend}
                        disabled={resendTimer > 0}
                    >
                        <Text style={[
                            styles.resendButton,
                            resendTimer > 0 && styles.resendButtonDisabled
                        ]}>
                            {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend Code'}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.slate[900],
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
    content: {
        flex: 1,
        paddingHorizontal: 32,
        paddingTop: 140,
        alignItems: 'center',
    },
    header: {
        alignItems: 'center',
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
        textAlign: 'center',
    },
    otpContainer: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 24,
    },
    otpInput: {
        width: 64,
        height: 72,
        backgroundColor: colors.slate[800],
        borderRadius: borderRadius.lg,
        borderWidth: 2,
        borderColor: colors.slate[700],
        fontSize: 28,
        fontWeight: '800',
        color: colors.white,
        textAlign: 'center',
    },
    otpInputFilled: {
        borderColor: colors.emerald[500],
        backgroundColor: colors.slate[800],
    },
    otpInputError: {
        borderColor: colors.red[500],
        backgroundColor: colors.red[500] + '10',
    },
    errorText: {
        color: colors.red[400],
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 16,
        textAlign: 'center',
    },
    loadingDots: {
        flexDirection: 'row',
        gap: 8,
        marginVertical: 16,
    },
    dot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: colors.emerald[400],
    },
    resendContainer: {
        marginTop: 32,
        alignItems: 'center',
        gap: 8,
    },
    resendText: {
        color: colors.slate[500],
        fontSize: 14,
        fontWeight: '500',
    },
    resendButton: {
        color: colors.emerald[400],
        fontSize: 14,
        fontWeight: '700',
    },
    resendButtonDisabled: {
        color: colors.slate[500],
    },
});
