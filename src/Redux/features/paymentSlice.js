import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  method: 'card',
  status: 'idle',
};

const paymentSlice = createSlice({
  name: 'payment',
  initialState,
  reducers: {
    setMethod: (state, action) => {
      state.method = action.payload;
    },
    setStatus: (state, action) => {
      state.status = action.payload;
    },
  },
});

export const { setMethod, setStatus } = paymentSlice.actions;
export default paymentSlice.reducer;
