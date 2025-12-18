import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TOrder } from '@utils-types';
import type { RootState } from '../../services/store';
import { orderBurger, getOrders, getOrderByNumber } from '../thunk/orderThunk';
import { TNewOrderResponse } from '@api';

type OrderState = {
  orderRequest: boolean;
  orderModalData: TOrder | null;
  ordersHistory: TOrder[];
  errorText: string;
};

const initialState: OrderState = {
  orderRequest: false,
  orderModalData: null,
  ordersHistory: [],
  errorText: ''
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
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
      .addCase(orderBurger.pending, (state) => {
        state.orderRequest = true;
        state.errorText = '';
      })
      .addCase(orderBurger.rejected, (state) => {
        state.orderRequest = false;
        state.errorText = 'Ошибка оформления заказа';
      })
      .addCase(
        orderBurger.fulfilled,
        (state, action: PayloadAction<TNewOrderResponse>) => {
          state.orderRequest = false;
          state.ordersHistory = [...state.ordersHistory, action.payload.order];
          state.orderModalData = action.payload.order;
        }
      )
      .addCase(getOrders.pending, (state) => {
        state.orderRequest = true;
        state.errorText = '';
      })
      .addCase(getOrders.rejected, (state) => {
        state.orderRequest = false;
        state.errorText = 'Ошибка';
      })
      .addCase(
        getOrders.fulfilled,
        (state, action: PayloadAction<TOrder[]>) => {
          state.orderRequest = false;
          state.ordersHistory = action.payload;
        }
      )
      .addCase(getOrderByNumber.pending, (state) => {
        state.orderRequest = true;
        state.errorText = '';
      })
      .addCase(getOrderByNumber.rejected, (state) => {
        state.orderRequest = false;
        state.errorText = 'Ошибка';
      })
      .addCase(
        getOrderByNumber.fulfilled,
        (state, action: PayloadAction<TOrder[]>) => {
          state.orderRequest = false;
          state.orderModalData = action.payload[0];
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
