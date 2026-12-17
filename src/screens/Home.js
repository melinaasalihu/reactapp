import React, { useState } from 'react';
import {
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const categories = [
    { name: 'Tablet', icon: 'tablet-portrait-outline' },
    { name: 'Mouse', icon: 'mouse-outline' },
    { name: 'Keyboard', icon: 'hardware-chip-outline' },
];

const products = [
    {
        id: 1,
        name: 'iPad 8',
        category: 'Tablet',
        description: 'Lorem ipsum dolor sit amet, ut labore et dolore magna aliqua.',
        price: '$880',
        image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=500&q=85',
    },
    {
        id: 2,
        name: 'Iphone X',
        category: 'iPhone',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, quis nostrud exercitation.',
        price: '$750',
        image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=500&q=85',
    },
    {
        id: 3,
        name: 'Samsung S21',
        category: 'Samsung',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, quis nostrud exercitation.',
        price: '$990',
        image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=500&q=85',
    },
    {
        id: 4,
        name: 'Wireless Mouse',
        category: 'Mouse',
        description: 'Ergonomic wireless mouse with smooth and precise control.',
        price: '$120',
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=500&q=85',
    },
    {
        id: 5,
        name: 'Mechanical Keyboard',
        category: 'Keyboard',
        description: 'Compact mechanical keyboard for work and gaming.',
        price: '$240',
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=500&q=85',
    },
];

const Home = () => {
    const [showAll, setShowAll] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState('Tablet');
    const visibleProducts = showAll ? products : products.slice(0, 3);

    return (
        <SafeAreaView style={styles.safeArea} edges={['top']}>
            <View style={styles.header}> 
                <Text style={styles.headerTitle}>Home</Text>
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.categoryRow}>
                    {categories.map((category) => {
                        const active = selectedCategory === category.name;
                        return (
                            <Pressable
                                key={category.name}
                                style={[styles.categoryItem, active && styles.categoryItemActive]}
                                onPress={() => setSelectedCategory(category.name)}
                            >
                                <View style={[styles.iconCircle, active && styles.iconCircleActive]}>
                                    <Ionicons
                                        name={category.icon}
                                        size={48}
                                        color={active ? '#0CAEF4' : '#0CAEF4'}
                                    />
                                </View>
                                <Text style={styles.categoryText}>{category.name}</Text>
                            </Pressable>
                        );
                    })}
                </View>

                <Text style={styles.sectionTitle}>Most popular products</Text>

                <View style={styles.productsList}>
                    {visibleProducts.map((product) => (
                        <View key={product.id} style={styles.productCard}>
                            <Image source={{ uri: product.image }} style={styles.productImage} resizeMode="cover" />
                            <View style={styles.productInfo}>
                                <Text style={styles.productName}>{product.name}</Text>
                                <Text style={styles.productCategory}>{product.category}</Text>
                                <Text style={styles.productDescription}>{product.description}</Text>
                                <View style={styles.priceBadge}>
                                    <Text style={styles.priceText}>{product.price}</Text>
                                </View>
                            </View>
                        </View>
                    ))}
                </View>

                <Pressable
                    style={({ pressed }) => [styles.viewMoreButton, pressed && styles.viewMorePressed]}
                    onPress={() => setShowAll((current) => !current)}
                >
                    <Text style={styles.viewMoreText}>{showAll ? 'View Less' : 'View More'}</Text>
                </Pressable>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#232E40' },
    header: {
        height: 58,
        backgroundColor: '#29364A',
        justifyContent: 'center',
        paddingHorizontal: 24,
    },
    headerTitle: { color: '#FFFFFF', fontSize: 22, fontWeight: '800' },
    scrollView: { flex: 1, backgroundColor: '#FFFFFF' },
    content: { paddingBottom: 26 },
    categoryRow: {
        height: 150,
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        paddingHorizontal: 0,
        backgroundColor: '#FFFFFF',
    },
    categoryItem: { width: '33.333%', alignItems: 'center' },
    categoryItemActive: {},
    iconCircle: {
        width: 94,
        height: 94,
        borderRadius: 47,
        backgroundColor: '#29364A',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    iconCircleActive: { backgroundColor: '#29364A' },
    categoryText: { fontSize: 16, color: '#222222', fontWeight: '600', marginTop: 10 },
    sectionTitle: {
        fontSize: 22,
        lineHeight: 28,
        color: '#202634',
        fontWeight: '800',
        marginHorizontal: 24,
        marginTop: 2,
        marginBottom: 18,
    },
    productsList: { paddingHorizontal: 24, gap: 22 },
    productCard: { flexDirection: 'row', minHeight: 150 },
    productImage: { width: 148, height: 150, borderRadius: 12, backgroundColor: '#E7EAF0' },
    productInfo: { flex: 1, marginLeft: 14, paddingTop: 6, paddingRight: 2 },
    productName: { color: '#252E3C', fontSize: 19, lineHeight: 23, fontWeight: '800' },
    productCategory: { color: '#54A6F8', fontSize: 15, lineHeight: 20, fontWeight: '600', marginTop: 2 },
    productDescription: {
        color: '#4B4F56',
        fontSize: 15,
        lineHeight: 19,
        fontStyle: 'italic',
        marginTop: 4,
    },
    priceBadge: {
        alignSelf: 'flex-start',
        backgroundColor: '#667085',
        borderRadius: 16,
        marginTop: 8,
        paddingHorizontal: 9,
        height: 28,
        justifyContent: 'center',
    },
    priceText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
    viewMoreButton: {
        height: 64,
        marginHorizontal: 24,
        marginTop: 22,
        borderRadius: 9,
        backgroundColor: '#42BFF5',
        alignItems: 'center',
        justifyContent: 'center',
    },
    viewMorePressed: { opacity: 0.8 },
    viewMoreText: { color: '#FFFFFF', fontSize: 17, fontWeight: '800' },
});

export default Home;