import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  setCurrentBooking,
  addBooking,
} from '../../Redux/features/bookingsSlice';
import myColor from '../../utils/Themes/Color';
import Ionicons from 'react-native-vector-icons/Ionicons';

const Booking = ({ route, navigation }) => {
  const dispatch = useDispatch();
  const { event } = route.params;
  const currentBooking = useSelector(state => state.bookings.currentBooking);

  const handleBook = () => {
    const newBooking = {
      bookingId: Date.now(),
      eventId: event.id,
      title: event.title,
      date: new Date().toISOString(),
      status: 'pending',
      paymentStatus: 'unpaid',
    };
    dispatch(setCurrentBooking(newBooking));
    navigation.navigate('Payment');
  };

  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          padding: 10,
          paddingTop: 40,
        }}
      >
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back-outline" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={styles.title}>Booking for: {event.title}</Text>
        <TouchableOpacity style={styles.btn} onPress={handleBook}>
          <Text style={{ color: '#fff' }}>Proceed to Payment</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 20,
  },
  btn: {
    backgroundColor: myColor.primary,
    padding: 15,
    borderRadius: 10,
  },
});

export default Booking;
