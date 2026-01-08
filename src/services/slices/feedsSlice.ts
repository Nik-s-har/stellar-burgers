import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { TOrder, TOrdersData } from '@utils-types';
import type { RootState } from '../../services/store';
import { getFeedsApi } from '@api';

export const getFeeds = createAsyncThunk<
  TOrdersData,
  void,
  { rejectValue: string }
>('feeds/getFeeds', async (_, { rejectWithValue }) => {
  try {
    const data = await getFeedsApi();
    return data;
  } catch (err) {
    return rejectWithValue((err as Error).message || 'Unknown error');
  }
});

export type TFeedState = TOrdersData & {
  errorText: string;
};

export const feedInitialState: TFeedState = {
  orders: [],
  total: 0,
  totalToday: 0,
  errorText: ''
};

const feedSlice = createSlice({
  name: 'feed',
  initialState: feedInitialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getFeeds.pending, (state) => {
        state.errorText = '';
      })
      .addCase(getFeeds.fulfilled, (state, action) => {
        state.orders = action.payload.orders;
        state.total = action.payload.total;
        state.totalToday = action.payload.totalToday;
      })
      .addCase(getFeeds.rejected, (state, action) => {
        state.errorText =
          action.payload ?? action.error.message ?? 'Unknown error';
      });
  }
});

export const selectOrders = (state: RootState) => state.feed.orders;
export const selectFeed = (state: RootState) => state.feed;

export default feedSlice.reducer;
