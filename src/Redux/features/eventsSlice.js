import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  list: [],
  loading: false,
  error: null,
};

const eventsSlice = createSlice({
  name: 'events',
  initialState,
  reducers: {
    setEvents: (state, action) => {
      state.list = action.payload;
    },
    addEvent: (state, action) => {
      state.list.push(action.payload);
    },
  },
});

export const { setEvents, addEvent } = eventsSlice.actions;
export default eventsSlice.reducer;
