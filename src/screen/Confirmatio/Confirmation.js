import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import myColor from '../../utils/Themes/Color';

const Confirmation = ({ navigation }) => {
  const currentBooking = useSelector(state => state.bookings.currentBooking);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Booking Confirmed!</Text>
      <Text style={styles.subtitle}>{currentBooking?.title}</Text>
      <TouchableOpacity
        style={styles.btn}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={{ color: '#fff' }}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 10 },
  subtitle: { fontSize: 18, color: '#555', marginBottom: 30 },
  btn: {
    backgroundColor: myColor.primary,
    padding: 15,
    borderRadius: 10,
  },
});

export default Confirmation;
