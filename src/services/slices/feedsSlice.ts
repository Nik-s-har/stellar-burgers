import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { TOrder, TOrdersData } from '@utils-types';
import type { RootState } from '../../services/store';
import { getFeedsApi } from '@api';

export const getFeeds = createAsyncThunk<TOrdersData>(
  'feeds/getFeeds',
  async (_, { rejectWithValue }) => {
    try {
      const data = await getFeedsApi();
      return data;
    } catch (err) {
      return rejectWithValue((err as Error).message || 'Unknown error');
    }
  }
);

const initialState: TOrdersData = {
  orders: [],
  total: 0,
  totalToday: 0
};

const feedSlice = createSlice({
  name: 'feed',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getFeeds.pending, (state) => {})
      .addCase(getFeeds.fulfilled, (state, action) => {
        state.orders = action.payload.orders;
        state.total = action.payload.total;
        state.totalToday = action.payload.totalToday;
      })
      .addCase(getFeeds.rejected, (state, action) => {
        console.log('Что-то пошло не так');
      });
  }
});

export const selectOrders = (state: RootState) => state.feed.orders;
export const selectFeed = (state: RootState) => state.feed;

export default feedSlice.reducer;
