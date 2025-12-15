import { View, Text, FlatList, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { products } from '../../constants';
import ProductCard from '../../components/ProductCard';
import { Search } from 'lucide-react-native';
import { useState } from 'react';

export default function Shop() {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <SafeAreaView className="flex-1 bg-stone-50" edges={['top']}>
            <View className="px-6 py-4 bg-white border-b border-stone-100">
                <Text className="text-2xl font-bold text-stone-800 mb-4">Shop</Text>
                <View className="bg-stone-100 rounded-xl px-4 py-3 flex-row items-center gap-2">
                    <Search size={20} color="#78716c" />
                    <TextInput
                        placeholder="Search products..."
                        className="flex-1 font-medium text-stone-700"
                        placeholderTextColor="#a8a29e"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>
            </View>

            <FlatList
                data={filteredProducts}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View className="flex-1 m-2">
                        <ProductCard product={item} />
                    </View>
                )}
                numColumns={2}
                contentContainerStyle={{ padding: 16 }}
                columnWrapperStyle={{ justifyContent: 'space-between' }}
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaView>
    );
}
