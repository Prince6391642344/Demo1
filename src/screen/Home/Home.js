import React, { useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import myColor from '../../utils/Themes/Color';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { setEvents } from '../../Redux/features/eventsSlice';

const Home = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const events = useSelector(state => state.events.list);

  useEffect(() => {
    // dummy initial events
    dispatch(
      setEvents([
        {
          id: 1,
          title: 'Birthday Surprise',
          image: 'https://picsum.photos/200/300?1',
        },
        {
          id: 2,
          title: 'Anniversary Event',
          image: 'https://picsum.photos/200/300?2',
        },
      ]),
    );
  }, [dispatch]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Ionicons name="menu-outline" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Home</Text>
        <View style={{ width: 24 }} />
      </View>

      <FlatList
        data={events}
        contentContainerStyle={{ padding: 10 }}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{ padding: 10 }}
            onPress={() => {
              navigation.navigate('Booking', { event: item });
            }}
          >
            <Image
              source={{ uri: item.image }}
              style={{ width: 100, height: 100, borderRadius: 10 }}
            />
            <Text>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
     flex: 1 
    },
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

export default Home;
