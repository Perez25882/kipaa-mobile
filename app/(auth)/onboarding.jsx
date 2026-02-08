import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import Animated, { FadeIn, FadeInRight } from 'react-native-reanimated';
import Slider from '@react-native-community/slider';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { colors, borderRadius, shadows } from '../../constants/theme';
import { useAppStore } from '../../store/useAppStore';

const PROTECTION_PRESETS = [10, 20, 30, 50];
const GOAL_OPTIONS = [
    { id: 'emergency', label: 'Emergency Fund', icon: 'shield-checkmark', description: 'For unexpected expenses' },
    { id: 'business', label: 'Business Capital', icon: 'briefcase', description: 'Grow your hustle' },
    { id: 'education', label: 'Education', icon: 'school', description: 'Invest in knowledge' },
    { id: 'bills', label: 'Bills & Rent', icon: 'receipt', description: 'Never miss a payment' },
    { id: 'travel', label: 'Travel & Leisure', icon: 'airplane', description: 'Explore the world' },
];

export default function OnboardingScreen() {
    const [step, setStep] = useState(1);
    const [name, setName] = useState('');
    const [protectionRate, setProtectionRate] = useState(10);
    const [selectedGoal, setSelectedGoal] = useState('');
    const updateUser = useAppStore((state) => state.updateUser);

    const handleNext = () => {
        if (step < 3) {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            setStep(step + 1);
        } else {
            handleComplete();
        }
    };

    const handleComplete = () => {
        updateUser({
            name,
            autoProtectRate: protectionRate / 100,
            autoProtectEnabled: true
        });
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        router.push('/(auth)/pin');
    };

    const canProceed = () => {
        if (step === 1) return name.trim().length >= 2;
        if (step === 2) return protectionRate >= 5;
        if (step === 3) return selectedGoal !== '';
        return false;
    };

    return (
        <View style={styles.container}>
            {/* Progress Bar */}
            <View style={styles.progressContainer}>
                {[1, 2, 3].map((i) => (
                    <View
                        key={i}
                        style={[
                            styles.progressDot,
                            step >= i && styles.progressDotActive,
                        ]}
                    />
                ))}
            </View>

            <ScrollView
                style={styles.content}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Step 1: Name */}
                {step === 1 && (
                    <Animated.View entering={FadeInRight.duration(400)}>
                        <Text style={styles.emoji}>👋</Text>
                        <Text style={styles.title}>What should we{'\n'}call you?</Text>
                        <Text style={styles.subtitle}>
                            We'll personalize your experience
                        </Text>

                        <TextInput
                            style={styles.nameInput}
                            value={name}
                            onChangeText={setName}
                            placeholder="Enter your name"
                            placeholderTextColor={colors.slate[500]}
                            autoFocus
                            autoCapitalize="words"
                        />
                    </Animated.View>
                )}

                {/* Step 2: Protection Rate */}
                {step === 2 && (
                    <Animated.View entering={FadeInRight.duration(400)}>
                        <View style={styles.iconWrapper}>
                            <Ionicons name="shield-checkmark" size={40} color={colors.emerald[600]} />
                        </View>
                        <Text style={styles.title}>Set your Protection{'\n'}Level</Text>
                        <Text style={styles.subtitle}>
                            We'll automatically secure this % from every deposit
                        </Text>

                        <View style={styles.amountDisplay}>
                            <Text style={styles.amount}>{protectionRate}</Text>
                            <Text style={styles.currency}>%</Text>
                        </View>

                        <View style={styles.sliderContainer}>
                            <Slider
                                style={styles.slider}
                                minimumValue={5}
                                maximumValue={50}
                                step={5}
                                value={protectionRate}
                                onValueChange={(value) => {
                                    setProtectionRate(value);
                                    Haptics.selectionAsync();
                                }}
                                minimumTrackTintColor={colors.emerald[500]}
                                maximumTrackTintColor={colors.slate[700]}
                                thumbTintColor={colors.emerald[500]}
                            />
                            <View style={styles.sliderLabels}>
                                <Text style={styles.sliderLabel}>5%</Text>
                                <Text style={styles.sliderLabel}>50%</Text>
                            </View>
                        </View>

                        <View style={styles.presetsContainer}>
                            {PROTECTION_PRESETS.map((preset) => (
                                <TouchableOpacity
                                    key={preset}
                                    style={[
                                        styles.presetButton,
                                        protectionRate === preset && styles.presetButtonActive,
                                    ]}
                                    onPress={() => {
                                        setProtectionRate(preset);
                                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                                    }}
                                >
                                    <Text style={[
                                        styles.presetText,
                                        protectionRate === preset && styles.presetTextActive,
                                    ]}>
                                        {preset}%
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </Animated.View>
                )}

                {/* Step 3: First Savings Goal */}
                {step === 3 && (
                    <Animated.View entering={FadeInRight.duration(400)}>
                        <View style={styles.iconWrapper}>
                            <Ionicons name="flag" size={40} color={colors.emerald[600]} />
                        </View>
                        <Text style={styles.title}>What is your{'\n'}primary goal?</Text>
                        <Text style={styles.subtitle}>
                            Give your protected funds a purpose
                        </Text>

                        <View style={styles.goalsContainer}>
                            {GOAL_OPTIONS.map((goal, index) => (
                                <Animated.View
                                    key={goal.id}
                                    entering={FadeIn.delay(index * 100).duration(300)}
                                >
                                    <TouchableOpacity
                                        style={[
                                            styles.goalCard,
                                            selectedGoal === goal.id && styles.goalCardActive,
                                        ]}
                                        onPress={() => {
                                            setSelectedGoal(goal.id);
                                            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                                        }}
                                        activeOpacity={0.7}
                                    >
                                        <Ionicons
                                            name={goal.icon}
                                            size={28}
                                            color={selectedGoal === goal.id ? colors.emerald[600] : colors.slate[400]}
                                        />
                                        <View style={styles.goalInfo}>
                                            <Text style={styles.goalLabel}>{goal.label}</Text>
                                            <Text style={styles.goalDescription}>{goal.description}</Text>
                                        </View>
                                        {selectedGoal === goal.id && (
                                            <View style={styles.checkMark}>
                                                <Ionicons name="checkmark" size={16} color={colors.white} />
                                            </View>
                                        )}
                                    </TouchableOpacity>
                                </Animated.View>
                            ))}
                        </View>
                    </Animated.View>
                )}
            </ScrollView>

            {/* Footer */}
            <View style={styles.footer}>
                {step > 1 && (
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => setStep(step - 1)}
                    >
                        <Text style={styles.backButtonText}>Back</Text>
                    </TouchableOpacity>
                )}
                <TouchableOpacity
                    style={[
                        styles.nextButton,
                        !canProceed() && styles.nextButtonDisabled,
                        step === 1 && styles.nextButtonFull,
                    ]}
                    onPress={handleNext}
                    disabled={!canProceed()}
                >
                    <Text style={styles.nextButtonText}>
                        {step === 3 ? 'Get Started' : 'Next'}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.slate[900],
        paddingTop: 60,
    },
    progressContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 12,
        marginBottom: 24,
    },
    progressDot: {
        width: 40,
        height: 6,
        borderRadius: 3,
        backgroundColor: colors.slate[700],
    },
    progressDotActive: {
        backgroundColor: colors.emerald[500],
        width: 60,
    },
    content: {
        flex: 1,
    },
    scrollContent: {
        padding: 24,
    },
    iconWrapper: {
        width: 64,
        height: 64,
        borderRadius: 20,
        backgroundColor: colors.emerald[500] + '20',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 24,
    },
    title: {
        fontSize: 32,
        fontWeight: '900',
        color: colors.white,
        letterSpacing: -1,
        lineHeight: 40,
        marginBottom: 12,
    },
    subtitle: {
        fontSize: 16,
        color: colors.slate[400],
        fontWeight: '500',
        marginBottom: 40,
    },
    nameInput: {
        backgroundColor: colors.slate[800],
        borderRadius: borderRadius.xl,
        padding: 20,
        fontSize: 18,
        fontWeight: '600',
        color: colors.white,
        borderWidth: 2,
        borderColor: colors.slate[700],
    },
    amountDisplay: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'center',
        marginBottom: 32,
    },
    currency: {
        fontSize: 24,
        fontWeight: '700',
        color: colors.slate[400],
        marginTop: 8,
        marginLeft: 4,
    },
    amount: {
        fontSize: 72,
        fontWeight: '900',
        color: colors.white,
        letterSpacing: -2,
    },
    sliderContainer: {
        marginBottom: 24,
    },
    slider: {
        width: '100%',
        height: 40,
    },
    sliderLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: -4,
    },
    sliderLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: colors.slate[500],
    },
    presetsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        justifyContent: 'center',
    },
    presetButton: {
        paddingVertical: 14,
        paddingHorizontal: 24,
        borderRadius: borderRadius.lg,
        backgroundColor: colors.slate[800],
        borderWidth: 2,
        borderColor: colors.slate[700],
    },
    presetButtonActive: {
        backgroundColor: colors.emerald[500] + '20',
        borderColor: colors.emerald[500],
    },
    presetText: {
        fontSize: 14,
        fontWeight: '700',
        color: colors.slate[400],
    },
    presetTextActive: {
        color: colors.emerald[400],
    },
    goalsContainer: {
        gap: 12,
    },
    goalCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.slate[800],
        borderRadius: borderRadius.xl,
        padding: 20,
        borderWidth: 2,
        borderColor: colors.slate[700],
        gap: 16,
    },
    goalCardActive: {
        borderColor: colors.emerald[500],
        backgroundColor: colors.emerald[500] + '10',
    },
    goalIcon: {
        fontSize: 32,
    },
    goalInfo: {
        flex: 1,
    },
    goalLabel: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.white,
        marginBottom: 4,
    },
    goalDescription: {
        fontSize: 13,
        color: colors.slate[400],
        fontWeight: '500',
    },
    checkMark: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: colors.emerald[500],
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkMarkText: {
        color: colors.white,
        fontWeight: '800',
        fontSize: 14,
    },
    footer: {
        flexDirection: 'row',
        padding: 24,
        gap: 12,
        borderTopWidth: 1,
        borderTopColor: colors.slate[800],
    },
    backButton: {
        flex: 1,
        paddingVertical: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    backButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.slate[400],
    },
    nextButton: {
        flex: 2,
        backgroundColor: colors.emerald[500],
        borderRadius: borderRadius.xl,
        paddingVertical: 20,
        alignItems: 'center',
        justifyContent: 'center',
        ...shadows.lg,
    },
    nextButtonFull: {
        flex: 1,
    },
    nextButtonDisabled: {
        backgroundColor: colors.slate[700],
    },
    nextButtonText: {
        fontSize: 16,
        fontWeight: '800',
        color: colors.white,
    },
});
