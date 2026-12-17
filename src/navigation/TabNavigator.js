import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MainStackNavigator, AboutStackNavigator } from './StackNavigator';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarShowLabel: false,
                tabBarActiveTintColor: '#FFFFFF',
                tabBarInactiveTintColor: '#AAB2BF',
                tabBarStyle: {
                    height: 64,
                    backgroundColor: '#29364A',
                    borderTopWidth: 0,
                    elevation: 10,
                },
                tabBarIcon: ({ color, focused }) => {
                    const name = route.name === 'Home'
                        ? (focused ? 'home' : 'home-outline')
                        : (focused ? 'laptop' : 'laptop-outline');
                    return <Ionicons name={name} size={29} color={color} />;
                },
            })}
        >
            <Tab.Screen name="Home" component={MainStackNavigator} />
            <Tab.Screen name="About" component={AboutStackNavigator} />
        </Tab.Navigator>
    );
};

export default BottomTabNavigator;
