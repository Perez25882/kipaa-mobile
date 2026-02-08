import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Image,
    Alert,
} from 'react-native';
import { router } from 'expo-router';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { colors, borderRadius, shadows } from '../../constants/theme';
import { useAppStore } from '../../store/useAppStore';
import { authApi } from '../../services/api/auth';

export default function LoginScreen() {
    const [phone, setPhone] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const setPendingPhone = useAppStore((state) => state.setPendingPhone);

    const formatPhone = (text) => {
        const digits = text.replace(/\D/g, '');
        if (digits.length <= 3) return digits;
        if (digits.length <= 6) return `${digits.slice(0, 3)} ${digits.slice(3)}`;
        return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6, 10)}`;
    };

    const handlePhoneChange = (text) => {
        const formatted = formatPhone(text);
        setPhone(formatted);
        setError('');
    };

    const handleSubmit = async () => {
        const digits = phone.replace(/\D/g, '');
        if (digits.length < 9) {
            setError('Please enter a valid phone number');
            return;
        }

        setIsLoading(true);
        try {
            // Check if user exists (mock check)
            // In real app, we might check availability here or just proceed to OTP
            await new Promise(resolve => setTimeout(resolve, 800)); // Simulate network check

            setPendingPhone(`+233${digits}`);
            router.push('/(auth)/otp');
        } catch (err) {
            setError('Something went wrong. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handlePINLogin = () => {
        router.push('/(auth)/pin?mode=login');
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="handled"
            >
                {/* Background Decorations */}
                <View style={styles.bgCircle1} />
                <View style={styles.bgCircle2} />

                {/* Header */}
                <Animated.View
                    style={styles.header}
                    entering={FadeInDown.duration(600)}
                >
                    <Image
                        source={require('../../assets/logo.png')}
                        style={styles.logoImage}
                        resizeMode="contain"
                    />
                    <Text style={styles.title}>Welcome to Kipaa</Text>
                    <Text style={styles.subtitle}>Stop Impulse Spending</Text>
                </Animated.View>

                {/* Form */}
                <Animated.View
                    style={styles.formContainer}
                    entering={FadeInUp.delay(200).duration(600)}
                >
                    <View style={styles.inputWrapper}>
                        <View style={styles.countryCode}>
                            <Ionicons name="flag" size={20} color={colors.slate[900]} />
                            <Text style={styles.codeText}>+233</Text>
                        </View>
                        <TextInput
                            style={styles.phoneInput}
                            value={phone}
                            onChangeText={handlePhoneChange}
                            placeholder="24 123 4567"
                            placeholderTextColor={colors.slate[400]}
                            keyboardType="phone-pad"
                            maxLength={12}
                            autoFocus
                        />
                    </View>

                    {error ? (
                        <Animated.Text
                            style={styles.errorText}
                            entering={FadeInDown.duration(300)}
                        >
                            {error}
                        </Animated.Text>
                    ) : null}

                    <TouchableOpacity
                        style={[
                            styles.continueButton,
                            (!phone || isLoading) && styles.continueButtonDisabled
                        ]}
                        onPress={handleSubmit}
                        disabled={!phone || isLoading}
                        activeOpacity={0.8}
                    >
                        {isLoading ? (
                            <Text style={styles.buttonText}>Verifying...</Text>
                        ) : (
                            <>
                                <Text style={styles.buttonText}>Continue</Text>
                                <Text style={styles.buttonIcon}>→</Text>
                            </>
                        )}
                    </TouchableOpacity>
                </Animated.View>

                {/* Divider */}
                <View style={styles.divider}>
                    <View style={styles.dividerLine} />
                    <Text style={styles.dividerText}>or</Text>
                    <View style={styles.dividerLine} />
                </View>

                {/* PIN Login */}
                <Animated.View entering={FadeInUp.delay(400).duration(600)}>
                    <TouchableOpacity
                        style={styles.pinButton}
                        onPress={handlePINLogin}
                        activeOpacity={0.7}
                    >
                        <View style={styles.pinIcon}>
                            <Text style={styles.pinIconText}>🔐</Text>
                        </View>
                        <View>
                            <Text style={styles.pinButtonTitle}>Login with PIN</Text>
                            <Text style={styles.pinButtonSubtitle}>For returning users</Text>
                        </View>
                    </TouchableOpacity>
                </Animated.View>

                {/* Footer */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>
                        By continuing, you agree to our{' '}
                        <Text style={styles.footerLink}>Terms</Text> and{' '}
                        <Text style={styles.footerLink}>Privacy Policy</Text>
                    </Text>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.slate[900],
    },
    scrollContent: {
        flexGrow: 1,
        padding: 24,
        paddingTop: 80,
    },
    bgCircle1: {
        position: 'absolute',
        top: -100,
        right: -100,
        width: 300,
        height: 300,
        borderRadius: 150,
        backgroundColor: colors.emerald[500],
        opacity: 0.1,
    },
    bgCircle2: {
        position: 'absolute',
        bottom: 100,
        left: -150,
        width: 300,
        height: 300,
        borderRadius: 150,
        backgroundColor: colors.cyan[500],
        opacity: 0.05,
    },
    header: {
        alignItems: 'center',
        marginBottom: 48,
    },
    logoImage: {
        width: 120,
        height: 120,
        marginBottom: 24,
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
    formContainer: {
        marginBottom: 32,
    },
    inputWrapper: {
        flexDirection: 'row',
        backgroundColor: colors.slate[800],
        borderRadius: borderRadius.xl,
        overflow: 'hidden',
        borderWidth: 2,
        borderColor: colors.slate[700],
        marginBottom: 16,
    },
    countryCode: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 18,
        backgroundColor: colors.slate[700],
        gap: 8,
    },
    flag: {
        fontSize: 24,
    },
    codeText: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.white,
    },
    phoneInput: {
        flex: 1,
        paddingHorizontal: 16,
        fontSize: 18,
        fontWeight: '600',
        color: colors.white,
        letterSpacing: 1,
    },
    errorText: {
        color: colors.red[400],
        fontSize: 13,
        fontWeight: '600',
        marginBottom: 16,
        paddingLeft: 4,
    },
    continueButton: {
        backgroundColor: colors.emerald[500],
        borderRadius: borderRadius.xl,
        paddingVertical: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        ...shadows.lg,
    },
    continueButtonDisabled: {
        backgroundColor: colors.slate[700],
    },
    buttonText: {
        color: colors.white,
        fontSize: 16,
        fontWeight: '800',
        letterSpacing: 0.5,
    },
    buttonIcon: {
        color: colors.white,
        fontSize: 18,
        fontWeight: '800',
    },
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 24,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: colors.slate[700],
    },
    dividerText: {
        color: colors.slate[500],
        fontSize: 12,
        fontWeight: '600',
        paddingHorizontal: 16,
        textTransform: 'uppercase',
        letterSpacing: 2,
    },
    pinButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.slate[800],
        borderRadius: borderRadius.xl,
        padding: 16,
        gap: 16,
        borderWidth: 1,
        borderColor: colors.slate[700],
    },
    pinIcon: {
        width: 48,
        height: 48,
        backgroundColor: colors.slate[700],
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    pinIconText: {
        fontSize: 24,
    },
    pinButtonTitle: {
        color: colors.white,
        fontSize: 15,
        fontWeight: '700',
    },
    pinButtonSubtitle: {
        color: colors.slate[400],
        fontSize: 12,
        fontWeight: '500',
        marginTop: 2,
    },
    footer: {
        marginTop: 'auto',
        paddingTop: 32,
        alignItems: 'center',
    },
    footerText: {
        color: colors.slate[500],
        fontSize: 12,
        textAlign: 'center',
        lineHeight: 18,
    },
    footerLink: {
        color: colors.emerald[400],
        fontWeight: '600',
    },
});
