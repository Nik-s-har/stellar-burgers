import {
  createSlice,
  PayloadAction,
  isPending,
  isRejected
} from '@reduxjs/toolkit';
import { TOrder } from '@utils-types';
import type { RootState } from '../../services/store';
import { orderBurger, getOrders, getOrderByNumber } from '../thunk/orderThunk';
import { TNewOrderResponse } from '@api';

export type TOrderState = {
  orderRequest: boolean;
  orderModalData: TOrder | null;
  ordersHistory: TOrder[];
  errorText: string;
};

export const ordersInitialState: TOrderState = {
  orderRequest: false,
  orderModalData: null,
  ordersHistory: [],
  errorText: ''
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState: ordersInitialState,
  reducers: {
    setOrderRequest(state, action: PayloadAction<boolean>) {
      state.orderRequest = action.payload;
    },
    setOrderModalData(state, action: PayloadAction<TOrder | null>) {
      state.orderModalData = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(
        orderBurger.fulfilled,
        (state, action: PayloadAction<TNewOrderResponse>) => {
          state.orderRequest = false;
          state.ordersHistory = [...state.ordersHistory, action.payload.order];
          state.orderModalData = action.payload.order;
        }
      )
      .addCase(
        getOrders.fulfilled,
        (state, action: PayloadAction<TOrder[]>) => {
          state.orderRequest = false;
          state.ordersHistory = action.payload;
        }
      )
      .addCase(
        getOrderByNumber.fulfilled,
        (state, action: PayloadAction<TOrder[]>) => {
          state.orderRequest = false;
          state.orderModalData = action.payload[0];
        }
      )
      .addMatcher(
        isPending(orderBurger, getOrders, getOrderByNumber),
        (state) => {
          state.orderRequest = true;
          state.errorText = '';
        }
      )
      .addMatcher(
        isRejected(orderBurger, getOrders, getOrderByNumber),
        (state, action: any) => {
          state.orderRequest = false;
          state.errorText =
            action.payload ?? action.error.message ?? 'Неизвестная ошибка';
        }
      );
  }
});

export const { setOrderRequest, setOrderModalData } = ordersSlice.actions;
export const selectOrderRequest = (state: RootState) =>
  state.orders.orderRequest;
export const selectOrderModalData = (state: RootState) =>
  state.orders.orderModalData;
export const selectOrdersHistory = (state: RootState) =>
  state.orders.ordersHistory;

export default ordersSlice.reducer;
