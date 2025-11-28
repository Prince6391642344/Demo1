import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [
    { id: 1, title: 'First Item', image: 'https://picsum.photos/200/300?1' },
    { id: 2, title: 'Second Item', image: 'https://picsum.photos/200/300?2' },
    { id: 3, title: 'Third Item', image: 'https://picsum.photos/200/300?3' },
  ],
};

const dummyDataSlice = createSlice({
  name: 'dummyData',
  initialState,
  reducers: {},
});

export default dummyDataSlice.reducer;
