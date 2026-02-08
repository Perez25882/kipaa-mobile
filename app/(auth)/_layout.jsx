import { Stack } from 'expo-router';
import { colors } from '../../constants/theme';

export default function AuthLayout() {
    return (
        <Stack
            screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: colors.slate[900] },
                animation: 'slide_from_right',
            }}
        >
            <Stack.Screen name="login" />
            <Stack.Screen name="otp" />
            <Stack.Screen name="onboarding" />
            <Stack.Screen name="pin" />
        </Stack>
    );
}
