import { View, Text, ScrollView, Image, Pressable, FlatList } from 'react-native';
import { Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { products, features } from '../../constants';
import ProductCard from '../../components/ProductCard';
import { Leaf, Recycle, Truck, ShieldCheck } from 'lucide-react-native';

const iconMap = {
    Leaf: Leaf,
    Recycle: Recycle,
    Truck: Truck,
    ShieldCheck: ShieldCheck,
};

function FeatureItem({ item }) {
    const Icon = iconMap[item.icon];
    return (
        <View className="bg-white p-4 rounded-xl shadow-sm border border-stone-100 w-40 mr-4">
            <View className="w-10 h-10 bg-green-50 rounded-full items-center justify-center mb-3">
                <Icon size={20} color="#16a34a" />
            </View>
            <Text className="font-bold text-stone-800 mb-1">{item.title}</Text>
            <Text className="text-xs text-stone-500 leading-4">{item.description}</Text>
        </View>
    );
}

export default function Home() {
    const featuredProducts = products.slice(0, 4);

    return (
        <SafeAreaView className="flex-1 bg-stone-50" edges={['top']}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View className="px-6 py-4 flex-row justify-between items-center bg-white border-b border-stone-100">
                    <Text className="text-xl font-bold text-green-700">Eco-Store</Text>
                </View>

                {/* Hero Section */}
                <View className="px-6 py-8 items-center">
                    <View className="bg-green-50 px-3 py-1 rounded-full mb-4">
                        <Text className="text-green-600 font-semibold text-xs uppercase tracking-wider">
                            100% Natural & Sustainable
                        </Text>
                    </View>
                    <Text className="text-3xl font-bold text-stone-800 text-center mb-4 leading-tight">
                        Good for You,{'\n'}Good for the <Text className="text-green-600">Planet</Text>.
                    </Text>
                    <Text className="text-stone-500 text-center mb-8 px-4">
                        Shop our verified organic essentials. Plastic-free packaging and ethically sourced.
                    </Text>
                    <Link href="/products" asChild>
                        <Pressable className="bg-green-600 px-8 py-3 rounded-full shadow-lg shadow-green-200 active:opacity-90">
                            <Text className="text-white font-bold text-base">Shop Now</Text>
                        </Pressable>
                    </Link>
                </View>

                {/* Features Carousel */}
                <View className="py-6 pl-6">
                    <FlatList
                        data={features}
                        horizontal={true} // <-- EXPLICIT BOOLEAN FIX
                        showsHorizontalScrollIndicator={false} // <-- EXPLICIT BOOLEAN FIX
                        keyExtractor={(item) => item.id.toString()}
                        renderItem={({ item }) => <FeatureItem item={item} />}
                        contentContainerStyle={{ paddingRight: 24 }}
                    />
                </View>

                {/* Featured Products */}
                <View className="px-6 py-6 pb-20">
                    <View className="flex-row justify-between items-center mb-6">
                        <Text className="text-xl font-bold text-stone-800">New Arrivals</Text>
                        <Link href="/products" asChild>
                            <Pressable>
                                <Text className="text-green-600 font-medium">View All</Text>
                            </Pressable>
                        </Link>
                    </View>
                    <View className="gap-4">
                        {featuredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}