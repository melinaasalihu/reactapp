import React from 'react';
import { View, Text, StyleSheet, Button, Image, Dimensions } from 'react-native';
import Swiper from 'react-native-swiper';

const { width } = Dimensions.get('window');

const slides = [
    {
        uri: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85',
        title: 'Explore the outdoors',
    },
    {
        uri: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85',
        title: 'Discover new places',
    },
    {
        uri: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=85',
        title: 'Make memories',
    },
    {
        uri: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=85',
        title: 'Find your adventure',
    },
];

const Home = ({navigation}) => {
    return(
        <View style={styles.container}>
            <View style={styles.sliderContainer}>
                <Swiper
                    autoplay
                    autoplayTimeout={4}
                    loop
                    showsPagination
                    dotStyle={styles.dot}
                    activeDotStyle={styles.activeDot}
                >
                    {slides.map((slide) => (
                        <View key={slide.title} style={styles.slide}>
                            <Image
                                source={{ uri: slide.uri }}
                                style={styles.image}
                                resizeMode="cover"
                            />
                            <View style={styles.overlay} />
                            <Text style={styles.slideTitle}>{slide.title}</Text>
                        </View>
                    ))}
                </Swiper>
            </View>
            <Text>Welcome to Home Screen</Text>
            <Button 
                title="Go to About Screen"
                onPress={() => navigation.navigate('About')}
            />
            <Text>Drawer Navigation Button Functionality</Text>
            <Button 
                title="Open Drawer"
                onPress={() => navigation.openDrawer()}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F8FA',
        alignItems: 'center',
        justifyContent: 'center',
    },
    sliderContainer: {
        width: '100%',
        height: Math.min(width * 0.62, 260),
        marginTop: 12,
    },
    slide: {
        flex: 1,
        marginHorizontal: 16,
        borderRadius: 18,
        overflow: 'hidden',
        backgroundColor: '#DDE5EC',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.22)',
    },
    slideTitle: {
        position: 'absolute',
        left: 20,
        right: 20,
        bottom: 38,
        color: '#FFFFFF',
        fontSize: 24,
        fontWeight: '700',
    },
    dot: {
        width: 7,
        height: 7,
        borderRadius: 4,
        backgroundColor: 'rgba(255, 255, 255, 0.55)',
        marginHorizontal: 3,
        bottom: -8,
    },
    activeDot: {
        width: 20,
        height: 7,
        borderRadius: 4,
        backgroundColor: '#FFFFFF',
        marginHorizontal: 3,
        bottom: -8,
    },
});

export default Home;