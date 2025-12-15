import { View, Text, ScrollView, Image, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { products } from '../../constants';
import { useCart } from '../../context/CartContext';
import { ArrowLeft, Star, Leaf, ShieldCheck, ShoppingBag } from 'lucide-react-native';
import { useState } from 'react';

export default function ProductDetails() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);

    const product = products.find((p) => p.id === parseInt(id));

    if (!product) {
        return (
            <SafeAreaView className="flex-1 justify-center items-center bg-stone-50">
                <Text className="text-xl font-bold text-stone-800">Product not found</Text>
                <Pressable onPress={() => router.back()} className="mt-4">
                    <Text className="text-green-600 font-bold">Go Back</Text>
                </Pressable>
            </SafeAreaView>
        );
    }

    const handleIncrease = () => setQuantity(prev => prev + 1);
    const handleDecrease = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

    return (
        <SafeAreaView className="flex-1 bg-white" edges={['top']}>
            <ScrollView>
                {/* Header Image */}
                <View className="relative h-96 bg-stone-100">
                    <Image source={{ uri: product.image }} className="w-full h-full" resizeMode="cover" />
                    <Pressable
                        onPress={() => router.back()}
                        className="absolute top-4 left-4 bg-white/80 p-2 rounded-full"
                    >
                        <ArrowLeft size={24} color="#44403c" />
                    </Pressable>
                </View>

                {/* Content */}
                <View className="px-6 py-8 -mt-10 bg-white rounded-t-3xl shadow-xl min-h-[500px]">
                    {/* Badge & Stock */}
                    <View className="flex-row justify-between items-start mb-4">
                        <View className="bg-green-50 px-3 py-1 rounded-full">
                            <Text className="text-green-600 font-bold text-xs uppercase tracking-wider">
                                {product.category}
                            </Text>
                        </View>
                        <Text className="text-stone-400 font-medium text-xs bg-stone-50 px-2 py-1 rounded">
                            In Stock
                        </Text>
                    </View>

                    {/* Title & Price */}
                    <Text className="text-3xl font-bold text-stone-900 mb-2">{product.name}</Text>

                    <View className="flex-row items-center gap-3 mb-6">
                        <View className="flex-row">
                            {[1, 2, 3, 4, 5].map(i => (
                                <Star key={i} size={18} fill="#facc15" color="#facc15" />
                            ))}
                        </View>
                        <Text className="text-stone-400 text-sm pl-3 border-l border-stone-200">128 Verified Reviews</Text>
                    </View>

                    <Text className="text-4xl font-extrabold text-stone-900 mb-6">{product.price} DA</Text>

                    <Text className="text-stone-600 text-base leading-7 mb-8">
                        {product.description}
                    </Text>

                    {/* Quantity */}
                    <View className="flex-row items-center gap-4 mb-8">
                        <Text className="font-semibold text-stone-700">Quantity:</Text>
                        <View className="flex-row items-center border border-stone-200 rounded-xl">
                            <Pressable onPress={handleDecrease} className="px-4 py-2 bg-stone-50 rounded-l-xl active:bg-stone-200">
                                <Text className="text-xl font-bold text-stone-600">-</Text>
                            </Pressable>
                            <Text className="px-4 text-lg font-bold text-stone-800">{quantity}</Text>
                            <Pressable onPress={handleIncrease} className="px-4 py-2 bg-stone-50 rounded-r-xl active:bg-stone-200">
                                <Text className="text-xl font-bold text-stone-600">+</Text>
                            </Pressable>
                        </View>
                    </View>

                    {/* Features */}
                    <View className="flex-row gap-3 mb-8 flex-wrap">
                        <View className="flex-row items-center gap-2 bg-stone-50 px-3 py-2 rounded-lg border border-stone-100">
                            <Leaf size={14} color="#16a34a" />
                            <Text className="text-xs font-medium text-stone-600">100% Organic</Text>
                        </View>
                        <View className="flex-row items-center gap-2 bg-stone-50 px-3 py-2 rounded-lg border border-stone-100">
                            <ShieldCheck size={14} color="#16a34a" />
                            <Text className="text-xs font-medium text-stone-600">Quality Verified</Text>
                        </View>
                    </View>

                </View>
            </ScrollView>

            {/* Bottom Action Bar */}
            <SafeAreaView className="absolute bottom-0 left-0 right-0 bg-white p-2 border-t border-stone-100 shadow-lg">
                <View className="flex-row  gap-2">
                    <Pressable
                        onPress={() => {
                            addToCart(product, quantity);
                            router.push('/cart');
                        }}
                        className="flex-1 bg-stone-100 py-3 rounded-xl items-center flex-row justify-center gap-2 active:bg-stone-200"
                    >
                        <ShoppingBag size={20} color="#44403c" />
                        <Text className="font-bold text-stone-800 text-lg">Add to Cart</Text>
                    </Pressable>

                    <Pressable className="flex-1 bg-green-600 py-3 rounded-xl items-center justify-center shadow-lg shadow-green-200 active:bg-green-700">
                        <Text className="font-bold flex-1 text-white text-xl">Buy Now</Text>
                    </Pressable>
                </View>
            </SafeAreaView>
        </SafeAreaView>
    );
}
