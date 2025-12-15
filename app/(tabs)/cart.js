import { View, Text, ScrollView, Image, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCart } from '../../context/CartContext';
import { Trash2 } from 'lucide-react-native';
import { Link, useRouter } from 'expo-router';

export default function Cart() {
    const { cartItems, removeFromCart, cartTotal, clearCart } = useCart();
    const router = useRouter();

    const handleCheckout = () => {
        Alert.alert(
            "Checkout",
            "Proceed to payment?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Confirm",
                    onPress: () => {
                        clearCart();
                        Alert.alert("Success", "Order placed successfully!");
                        router.replace("/");
                    }
                }
            ]
        );
    };

    if (cartItems.length === 0) {
        return (
            <SafeAreaView className="flex-1 bg-stone-50 items-center justify-center p-6">
                <Text className="text-stone-400 text-lg mb-4">Your cart is empty.</Text>
                <Link href="/products" asChild>
                    <Pressable className="bg-green-600 px-6 py-3 rounded-xl">
                        <Text className="text-white font-bold">Start Shopping</Text>
                    </Pressable>
                </Link>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-stone-50" edges={['top']}>
            <View className="px-6 py-4 bg-white border-b border-stone-100 mb-4">
                <Text className="text-2xl font-bold text-stone-800">Your Cart</Text>
            </View>

            <ScrollView className="flex-1 px-4">
                {cartItems.map((item) => (
                    <View key={item.id} className="bg-white p-4 rounded-2xl mb-4 flex-row gap-4 shadow-sm border border-stone-100">
                        <View className="w-20 h-20 bg-stone-100 rounded-xl overflow-hidden">
                            <Image source={{ uri: item.image }} className="w-full h-full" resizeMode="cover" />
                        </View>
                        <View className="flex-1 justify-between">
                            <View>
                                <Text className="font-bold text-stone-800 text-base" numberOfLines={1}>{item.name}</Text>
                                <Text className="text-green-600 font-semibold mt-1">{item.price} DA</Text>
                            </View>
                            <View className="flex-row justify-between items-center">
                                <Text className="text-stone-500 bg-stone-100 px-2 py-1 rounded text-xs font-bold">Qty: {item.quantity}</Text>
                                <Pressable onPress={() => removeFromCart(item.id)} className="p-2">
                                    <Trash2 size={20} color="#ef4444" />
                                </Pressable>
                            </View>
                        </View>
                    </View>
                ))}
            </ScrollView>

            <View className="bg-white p-6 shadow-lg rounded-t-3xl border-t border-stone-100">
                <View className="flex-row justify-between items-center mb-6">
                    <Text className="text-stone-500 font-medium text-lg">Subtotal</Text>
                    <Text className="text-3xl font-bold text-stone-900">{cartTotal} DA</Text>
                </View>
                <Pressable
                    onPress={handleCheckout}
                    className="bg-green-600 w-full py-4 rounded-2xl items-center shadow-lg shadow-green-200 active:bg-green-700"
                >
                    <Text className="text-white font-bold text-xl text-center"> Checkout</Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
}
