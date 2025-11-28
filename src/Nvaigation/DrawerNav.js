import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Tabnavigation from './Tabnavigation';
import CustomDrawer from './CustomDrawer';

const Drawer = createDrawerNavigator();

const DrawerNav = ({ user }) => {
  return (
    <Drawer.Navigator
     drawerContent={(props) => <CustomDrawer {...props} user={user} />}
      screenOptions={({ navigation }) => ({
        
        drawerInactiveTintColor: 'black',
        drawerStyle: { backgroundColor: '#9a6e6eff' },
        headerShown: false,
        headerLeft: () => (
          <Ionicons
            name="menu-outline"
            size={28}
            color="black"
            style={{ marginLeft: 15 }}
            onPress={() => navigation.openDrawer()}
          />
        ),
      })}
    >
      <Drawer.Screen name="HomeTabs" >
        {props => <Tabnavigation {...props} user={user} />}
      </Drawer.Screen>
    </Drawer.Navigator>
  );
};

export default DrawerNav;
