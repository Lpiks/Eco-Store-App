import { View, Text, Image, Pressable } from 'react-native';
import { Link } from 'expo-router';
import { ShoppingBag, Star } from 'lucide-react-native';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
    const { addToCart } = useCart();

    return (
        <Link href={`/product/${product.id}`} asChild>
            <Pressable className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden mb-4">
                <View className="h-48 bg-stone-100 relative">
                    <Image
                        source={{ uri: product.image }}
                        className="w-full h-full"
                        resizeMode="cover"
                    />
                    <View className="absolute top-3 left-3 bg-white/90 px-2 py-1 rounded-full">
                        <Text className="text-[10px] font-bold text-stone-600 uppercase tracking-wider">
                            {product.category}
                        </Text>
                    </View>
                </View>

                <View className="p-4">
                    <View className="flex-row justify-between items-start mb-2">
                        <View className="flex-1 mr-2">
                            <Text className="font-bold text-stone-800 text-base" numberOfLines={1}>
                                {product.name}
                            </Text>
                            <View className="flex-row items-center gap-1 mt-1">
                                <Star size={12} fill="#facc15" color="#facc15" />
                                <Text className="text-xs text-stone-400">4.8 (128)</Text>
                            </View>
                        </View>
                        <Text className="font-bold text-green-600 text-lg">{product.price} DA</Text>
                    </View>

                    <Pressable
                        onPress={(e) => {
                            e.stopPropagation();
                            addToCart(product);
                        }}
                        className="bg-stone-50 hover:bg-stone-100 p-3 rounded-xl flex-row items-center justify-center gap-2 border border-stone-100 active:bg-stone-200"
                    >
                        <ShoppingBag size={16} color="#44403c" />
                        <Text className="font-bold text-stone-600 text-sm">Add</Text>
                    </Pressable>
                </View>
            </Pressable>
        </Link>
    );
}
