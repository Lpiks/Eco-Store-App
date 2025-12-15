import { Tabs } from 'expo-router';
import { ShoppingBag, Home, Grid } from 'lucide-react-native';
import { View, Text } from 'react-native';
import { useCart } from '../../context/CartContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function TabIcon({ icon: Icon, color, name, focused }) {
    return (
        <View className="items-center justify-center gap-1 pt-1">
            <Icon size={24} color={color} strokeWidth={focused ? 2.5 : 2} />
            <Text style={{ color, fontSize: 10, fontWeight: focused ? '600' : '405' }}>{name}</Text>
        </View>
    );
}

function CartIcon({ color, focused }) {
    const { cartCount } = useCart();
    return (
        <View className="items-center justify-center gap-1 pt-1 relative">
            <View>
                <ShoppingBag size={24} color={color} strokeWidth={focused ? 2.5 : 2} />
                {cartCount > 0 && (
                    <View className="absolute -top-2 -right-2 bg-green-600 rounded-full min-w-[16px] h-4 items-center justify-center px-1 border border-white">
                        <Text className="text-white text-[10px] font-bold">{cartCount}</Text>
                    </View>
                )}
            </View>
            <Text style={{ color, fontSize: 10, fontWeight: focused ? '600' : '400' }}>Cart</Text>
        </View>
    );
}

export default function TabLayout() {
    const insets = useSafeAreaInsets();
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: false,
                tabBarStyle: {
                    height: 60 + insets.bottom,
                    paddingBottom: 5 + insets.bottom,
                    paddingTop: 5,
                    backgroundColor: '#fff',
                    borderTopWidth: 1,
                    borderTopColor: '#e5e5e5',
                },
                tabBarActiveTintColor: '#16a34a',
                tabBarInactiveTintColor: '#a8a29e',
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ color, focused }) => (
                        <TabIcon icon={Home} color={color} name="Home" focused={focused} />
                    ),
                }}
            />
            <Tabs.Screen
                name="products"
                options={{
                    title: 'Shop',
                    tabBarIcon: ({ color, focused }) => (
                        <TabIcon icon={Grid} color={color} name="Shop" focused={focused} />
                    ),
                }}
            />
            <Tabs.Screen
                name="cart"
                options={{
                    title: 'Cart',
                    tabBarIcon: ({ color, focused }) => (
                        <CartIcon color={color} focused={focused} />
                    ),
                }}
            />
        </Tabs>
    );
}
