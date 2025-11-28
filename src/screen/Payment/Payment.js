import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { setMethod, setStatus } from '../../Redux/features/paymentSlice';
import { addBooking } from '../../Redux/features/bookingsSlice';
import myColor from '../../utils/Themes/Color';
import Ionicons from 'react-native-vector-icons/Ionicons';

const Payment = ({ navigation }) => {
  const dispatch = useDispatch();
  const currentBooking = useSelector(state => state.bookings.currentBooking);
  const payment = useSelector(state => state.payment);

  const [cardNumber, setCardNumber] = useState('');

  const handlePay = () => {
    dispatch(setStatus('processing'));

    setTimeout(() => {
      dispatch(setStatus('success'));
      dispatch(
        addBooking({
          ...currentBooking,
          status: 'confirmed',
          paymentStatus: 'paid',
        }),
      );
      navigation.navigate('Confirmation');
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: 'row', alignItems: 'center' , padding:10, paddingTop:40 }}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back-outline" size={24} color="#000" />
        </TouchableOpacity>
      </View>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={styles.title}>Payment for {currentBooking?.title}</Text>

        <TextInput
          placeholder="Card Number"
          value={cardNumber}
          onChangeText={setCardNumber}
          style={styles.input}
        />

        <TouchableOpacity style={styles.btn} onPress={handlePay}>
          <Text style={{ color: '#fff' }}>
            {payment.status === 'processing' ? 'Processing...' : 'Pay Now'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
   
  },
  title: { fontSize: 20, fontWeight: '600', marginBottom: 20 },
  input: {
    width: '80%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 20,
  },
  btn: {
    backgroundColor: myColor.primary,
    padding: 15,
    borderRadius: 10,
    width: '80%',
    alignItems: 'center',
  },
});

export default Payment;
