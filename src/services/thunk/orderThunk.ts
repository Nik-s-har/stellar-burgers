import { createAsyncThunk } from '@reduxjs/toolkit';
import { orderBurgerApi, getOrdersApi, getOrderByNumberApi } from '@api';

export const orderBurger = createAsyncThunk(
  'orders/orderBurger',
  async (orderIngridients: string[], { rejectWithValue }) => {
    try {
      const data = await orderBurgerApi(orderIngridients);
      if (!data?.success) {
        return rejectWithValue(data);
      }
      return data;
    } catch (err) {
      return rejectWithValue((err as Error).message || 'Unknown error');
    }
  }
);

export const getOrders = createAsyncThunk(
  'orders/getOrders',
  async (_, { rejectWithValue }) => {
    try {
      const data = await getOrdersApi();
      if (!data?.success) {
        return rejectWithValue(data);
      }
      return data.orders;
    } catch (err) {
      return rejectWithValue((err as Error).message || 'Unknown error');
    }
  }
);

export const getOrderByNumber = createAsyncThunk(
  'orders/getOrderByNumber',
  async (number: number, { rejectWithValue }) => {
    try {
      const data = await getOrderByNumberApi(number);
      if (!data?.success) {
        return rejectWithValue(data);
      }
      return data.orders;
    } catch (err) {
      return rejectWithValue((err as Error).message || 'Unknown error');
    }
  }
);
