import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Home from '../screens/Home';
import About from '../screens/About';
import ProductDetail from '../screens/ProductDetail';

const Stack = createStackNavigator();

const screenOptions = {
    headerShown: false,
    animation: 'slide_from_right',
};

const MainStackNavigator = () => {
    return (
        <Stack.Navigator screenOptions={screenOptions}>
            <Stack.Screen name="Home" component={Home} />
            <Stack.Screen name="ProductDetail" component={ProductDetail} />
        </Stack.Navigator>
    );
};

const AboutStackNavigator = () => {
    return (
        <Stack.Navigator screenOptions={screenOptions}>
            <Stack.Screen name="About" component={About} />
        </Stack.Navigator>
    );
};

export { MainStackNavigator, AboutStackNavigator };