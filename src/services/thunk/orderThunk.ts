import { createAsyncThunk } from '@reduxjs/toolkit';
import { TOrder } from '@utils-types';
import {
  orderBurgerApi,
  getOrdersApi,
  getOrderByNumberApi,
  TNewOrderResponse
} from '@api';

export const orderBurger = createAsyncThunk<
  TNewOrderResponse, // fulfilled payload
  string[], // аргументы thunk
  { rejectValue: string } // payload rejected
>('orders/orderBurger', async (orderIngredients, { rejectWithValue }) => {
  try {
    const data = await orderBurgerApi(orderIngredients);
    if (!data?.success) {
      return rejectWithValue('Ошибка при создании заказа');
    }
    return data;
  } catch (err) {
    return rejectWithValue(
      err instanceof Error ? err.message : 'Unknown error'
    );
  }
});

export const getOrders = createAsyncThunk<
  TOrder[],
  void,
  { rejectValue: string }
>('orders/getOrders', async (_, { rejectWithValue }) => {
  try {
    const data = await getOrdersApi();
    if (!data?.success) {
      return rejectWithValue('Ошибка при получении списка заказов');
    }
    return data.orders;
  } catch (err) {
    return rejectWithValue(
      err instanceof Error ? err.message : 'Unknown error'
    );
  }
});

export const getOrderByNumber = createAsyncThunk<
  TOrder[],
  number,
  { rejectValue: string }
>('orders/getOrderByNumber', async (number: number, { rejectWithValue }) => {
  try {
    const data = await getOrderByNumberApi(number);
    if (!data?.success) {
      return rejectWithValue('Ошибка получения данных ордера');
    }
    return data.orders;
  } catch (err) {
    return rejectWithValue(
      err instanceof Error ? err.message : 'Unknown error'
    );
  }
});
