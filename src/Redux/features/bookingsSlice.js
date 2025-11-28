import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  history: [],
  currentBooking: null,
  loading: false,
  error: null,
};

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    setCurrentBooking: (state, action) => {
      state.currentBooking = action.payload;
    },
    addBooking: (state, action) => {
      state.history.push(action.payload);
    },
  },
});

export const { setCurrentBooking, addBooking } = bookingsSlice.actions;
export default bookingsSlice.reducer;
