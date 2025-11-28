import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import myColor from '../../utils/Themes/Color';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../Redux/features/authSlice';

const Profile = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const user = useSelector(state => state.auth.user);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Ionicons name="menu-outline" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Profile</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        {user ? (
          <>
            <Text style={{ fontSize: 18, fontWeight: '600' }}>
              Welcome, {user.name}
            </Text>
            <TouchableOpacity
              onPress={() => dispatch(logout())}
              style={{ marginTop: 20, padding: 10, backgroundColor: myColor.primary, borderRadius: 10 }}
            >
              <Text style={{ color: '#fff' }}>Logout</Text>
            </TouchableOpacity>
          </>
        ) : (
          <Text>No user logged in</Text>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: myColor.primary,
    height: 80,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '600',
  },
});

export default Profile;
