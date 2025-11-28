import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useAuth } from '../Auth/Auth'; 
import myClors from '../utils/Themes/Color';

const CustomDrawer = (props) => {
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      console.log('User logged out');   
    } catch (error) {
      console.error('Error logging out:', error);
      Alert.alert('Error', 'Something went wrong during logout.');
    }
  };

  return (
    <View style={{ flex: 1 }}>

      <View style={styles.header}>
        <Ionicons name="person-circle-outline" size={60} color="#fff" />
        <Text style={styles.username}>Welcome, {props.user?.name || 'User'} </Text>
      </View>

      
      <DrawerContentScrollView {...props}>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>

    
      <View style={styles.footer}>
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={24} color="#fff" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor:myClors.primary,
    paddingVertical: 40,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  username: {
    color: '#fff',
    fontSize: 18,
    marginTop: 10,
  },
  footer: {
    padding: 20,
    
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    marginLeft: 10,
  },
});

export default CustomDrawer;
