import { RootState } from './store';

export const selectOrderByNumber = (number: string) => (state: RootState) => {
  if (state.orders.ordersHistory.length) {
    const data = state.orders.ordersHistory.find(
      (item) => item.number === +number
    );
    if (data) return data;
  }
  if (state.feed.orders.length) {
    const data = state.feed.orders.find((item) => item.number === +number);
    if (data) return data;
  }
  if (state.orders.orderModalData?.number === +number) {
    return state.orders.orderModalData;
  }
  return null;
};
