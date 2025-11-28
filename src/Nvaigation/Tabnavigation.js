import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Home from '../screen/Home/Home';
import Search from '../screen/Search/Search';
import Profile from '../screen/Profile/Profile';

const Tab = createBottomTabNavigator();

const Tabnavigation = ({ user }) => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#ff5100ff',
        tabBarInactiveTintColor: '#b29090ff',
        tabBarStyle: {
          height: 90,
          paddingTop: 5,
          paddingBottom: 20,
        },
        tabBarLabelStyle: {
          paddingTop: 5,
          fontSize: 14,
          fontWeight: '500',
          letterSpacing: 0.5,
        },
        tabBarHideOnKeyboard: true,
        tabBarShowLabel: true,
      }}
    >
      <Tab.Screen
        name="Home"
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="home-outline" color={color} size={30} />
          ),
        }}
      >
        {props => <Home {...props} user={user} />}
      </Tab.Screen>
      <Tab.Screen
        name="Search"
        component={Search}
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="search-outline" color={color} size={30} />
          ),
        }}
      />

      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="person-outline" color={color} size={30} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default Tabnavigation;
