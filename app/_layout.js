import { Stack } from 'expo-router';
import { CartProvider } from '../context/CartContext';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import '../global.css';

import { LogBox } from 'react-native';

// Ignore specific warnings
LogBox.ignoreLogs([
    'SafeAreaView has been deprecated',
    'Linking requires a build-time setting',
]);

export default function RootLayout() {
    return (
        <SafeAreaProvider>
            <CartProvider>
                <Stack screenOptions={{ headerShown: false }}>
                    <Stack.Screen name="(tabs)" />
                    <Stack.Screen name="product/[id]" options={{ presentation: 'card', headerShown: false }} />
                </Stack>
            </CartProvider>
        </SafeAreaProvider>
    );
}
