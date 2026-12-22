import React, { useState } from 'react';
import { Image, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { products } from '../data/products';

const ProductDetail = ({ route, navigation }) => {
    const [purchaseVisible, setPurchaseVisible] = useState(false);
    const productId = route.params?.productId;
    const product = products.find((item) => item.id === productId);

    if (!product) {
        return (
            <SafeAreaView style={styles.safeArea} edges={['top']}>
                <View style={styles.header}>
                    <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
                        <Ionicons name="arrow-back" size={26} color="#FFFFFF" />
                    </Pressable>
                    <Text style={styles.headerTitle}>Product</Text>
                </View>
                <View style={styles.emptyState}>
                    <Text style={styles.emptyText}>Product not found.</Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.safeArea} edges={['top']}>
            <View style={styles.header}>
                <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={26} color="#FFFFFF" />
                </Pressable>
                <Text style={styles.headerTitle}>{product.name}</Text>
            </View>

            <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
                <Image source={{ uri: product.image }} style={styles.productImage} resizeMode="cover" />
                <View style={styles.detailsCard}>
                    <Text style={styles.category}>{product.category}</Text>
                    <Text style={styles.name}>{product.name}</Text>
                    <Text style={styles.description}>{product.description}</Text>
                    <View style={styles.priceBadge}>
                        <Text style={styles.price}>{product.price}</Text>
                    </View>
                    <Pressable
                        style={({ pressed }) => [styles.buyButton, pressed && styles.buyButtonPressed]}
                        onPress={() => setPurchaseVisible(true)}
                    >
                        <Ionicons name="cart-outline" size={22} color="#FFFFFF" />
                        <Text style={styles.buyText}>Buy Now</Text>
                    </Pressable>
                </View>
            </ScrollView>

            <Modal
                transparent
                visible={purchaseVisible}
                animationType="fade"
                onRequestClose={() => setPurchaseVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalCard}>
                        <View style={styles.successIcon}>
                            <Ionicons name="checkmark" size={34} color="#FFFFFF" />
                        </View>
                        <Text style={styles.modalTitle}>Added to cart</Text>
                        <Text style={styles.modalText}>{product.name} was added successfully.</Text>
                        <Pressable
                            style={({ pressed }) => [styles.modalButton, pressed && styles.buyButtonPressed]}
                            onPress={() => setPurchaseVisible(false)}
                        >
                            <Text style={styles.modalButtonText}>OK</Text>
                        </Pressable>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#29364A' },
    header: {
        height: 58,
        backgroundColor: '#29364A',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
    },
    backButton: {
        width: 42,
        height: 42,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 6,
    },
    headerTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: '800' },
    scrollView: { flex: 1, backgroundColor: '#FFFFFF' },
    content: { paddingBottom: 30 },
    productImage: {
        width: '100%',
        height: 280,
        backgroundColor: '#E7EAF0',
    },
    detailsCard: { paddingHorizontal: 24, paddingTop: 22 },
    category: { color: '#54A6F8', fontSize: 16, fontWeight: '700' },
    name: { color: '#252E3C', fontSize: 28, fontWeight: '800', marginTop: 6 },
    description: { color: '#4B4F56', fontSize: 17, lineHeight: 24, marginTop: 14 },
    priceBadge: {
        alignSelf: 'flex-start',
        backgroundColor: '#667085',
        borderRadius: 18,
        marginTop: 20,
        paddingHorizontal: 14,
        height: 36,
        justifyContent: 'center',
    },
    price: { color: '#FFFFFF', fontSize: 17, fontWeight: '800' },
    buyButton: {
        height: 56,
        borderRadius: 10,
        backgroundColor: '#42BFF5',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        marginTop: 24,
        gap: 8,
    },
    buyButtonPressed: { opacity: 0.8 },
    buyText: { color: '#FFFFFF', fontSize: 18, fontWeight: '800' },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.55)',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 30,
    },
    modalCard: {
        width: '100%',
        maxWidth: 360,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingVertical: 26,
    },
    successIcon: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#42BFF5',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },
    modalTitle: { color: '#252E3C', fontSize: 22, fontWeight: '800' },
    modalText: { color: '#4B4F56', fontSize: 16, lineHeight: 22, textAlign: 'center', marginTop: 8 },
    modalButton: {
        height: 48,
        width: '100%',
        borderRadius: 9,
        backgroundColor: '#42BFF5',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 22,
    },
    modalButtonText: { color: '#FFFFFF', fontSize: 17, fontWeight: '800' },
    emptyState: { flex: 1, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
    emptyText: { color: '#252E3C', fontSize: 17 },
});

export default ProductDetail;
