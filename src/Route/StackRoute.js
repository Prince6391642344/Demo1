import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Cart from '../screen/Cart/Cart';
import Details from '../screen/Details/Details';
import Login from '../screen/Login/Login';
import Splash from '../screen/Splash/Splash';
import Watchlist from '../screen/Watchlist/Watchlist';
import SignUp from '../screen/SignUp/SignUp';
import DrawerNav from '../Nvaigation/DrawerNav';
import { useAuth } from '../Auth/Auth';
import Booking from '../screen/Booking/Booking';
import Payment from '../screen/Payment/Payment';



const Stack = createNativeStackNavigator();

const StackRoute = () => {
  const { user, loading, initializing } = useAuth();

  if (loading || initializing) {
    return (
      <SafeAreaView
        style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
      >
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {user ? (
        <>
          <Stack.Screen name="Dashboard">
            {props => <DrawerNav {...props} user={user} />}
          </Stack.Screen>
          <Stack.Screen name="Cart" component={Cart} />
          <Stack.Screen name="Details" component={Details} />
          <Stack.Screen name="Watchlist" component={Watchlist} />
          <Stack.Screen name="Booking" component={Booking} />
          <Stack.Screen name="Payment" component={Payment} />
        </>
      ) : (
        <>
          <Stack.Screen name="Splash" component={Splash} />
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="SignUp" component={SignUp} />
        </>
      )}
    </Stack.Navigator>
  );
};

export default StackRoute;
