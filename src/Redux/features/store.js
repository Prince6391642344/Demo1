import { configureStore } from '@reduxjs/toolkit';
import dummyDataReducer from './dummyDataSlice';
import authReducer from './authSlice';
import eventsReducer from './eventsSlice';
import bookingsReducer from './bookingsSlice';
import paymentReducer from './paymentSlice';
import uiReducer from './uiSlice';


const store = configureStore({
  reducer: {
    dummyData: dummyDataReducer,
    auth: authReducer,
    events: eventsReducer,
    bookings: bookingsReducer,
    payment: paymentReducer,
    ui: uiReducer,
  },
});

export default store;
