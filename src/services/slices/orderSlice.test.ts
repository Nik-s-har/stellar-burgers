import { describe, test, expect } from '@jest/globals';

import { orderBurger, getOrders, getOrderByNumber } from '../thunk/orderThunk';
import orderSliceReducer, { ordersInitialState } from './ordersSlice';
import { TOrder } from '@utils-types';

describe('Тестирование среза orderSlice', () => {
  test('orderBurger.fullfild → устанавливает orderModalData, ordersHistory, сбрасывает флаг orderRequest', () => {
    const initialState = {
      ...ordersInitialState,
      orderRequest: true
    };
    const testData = {
      success: true,
      name: 'Био-марсианский краторный бургер',
      order: {
        ingredients: ['1', '2'],
        _id: '695a9ac9a64177001b325f71',
        status: 'done',
        name: 'Био-марсианский краторный бургер',
        createdAt: '2026-01-04T16:52:25.035Z',
        updatedAt: '2026-01-04T16:52:25.289Z',
        number: 100
      }
    };
    const expectedState = {
      orderRequest: false,
      orderModalData: {
        ingredients: ['1', '2'],
        _id: '695a9ac9a64177001b325f71',
        status: 'done',
        name: 'Био-марсианский краторный бургер',
        createdAt: '2026-01-04T16:52:25.035Z',
        updatedAt: '2026-01-04T16:52:25.289Z',
        number: 100
      },
      ordersHistory: [
        {
          ingredients: ['1', '2'],
          _id: '695a9ac9a64177001b325f71',
          status: 'done',
          name: 'Био-марсианский краторный бургер',
          createdAt: '2026-01-04T16:52:25.035Z',
          updatedAt: '2026-01-04T16:52:25.289Z',
          number: 100
        }
      ],
      errorText: ''
    };
    const newState = orderSliceReducer(
      initialState,
      orderBurger.fulfilled(testData, 'testId', ['1', '2'])
    );
    expect(newState).toEqual(expectedState);
  });
  test('getOrders.fulfilled → устанавливает ordersHistory, сбрасывает флаг orderRequest', () => {
    const initialState = {
      ...ordersInitialState,
      orderRequest: true
    };
    const testData: TOrder[] = [
      {
        ingredients: ['1', '2'],
        _id: '695a9ac9a64177001b325f71',
        status: 'done',
        name: 'Био-марсианский краторный бургер',
        createdAt: '2026-01-04T16:52:25.035Z',
        updatedAt: '2026-01-04T16:52:25.289Z',
        number: 100
      }
    ];
    const expectedState = {
      orderRequest: false,
      orderModalData: null,
      ordersHistory: [
        {
          ingredients: ['1', '2'],
          _id: '695a9ac9a64177001b325f71',
          status: 'done',
          name: 'Био-марсианский краторный бургер',
          createdAt: '2026-01-04T16:52:25.035Z',
          updatedAt: '2026-01-04T16:52:25.289Z',
          number: 100
        }
      ],
      errorText: ''
    };
    const newState = orderSliceReducer(
      initialState,
      getOrders.fulfilled(testData, 'test-id')
    );
    expect(newState).toEqual(expectedState);
  });
  test('getOrderByNumber.fulfilled → сбрасывает флаг orderRequest и записывает результат в orderModalData', () => {
    const initialState = {
      ...ordersInitialState,
      orderRequest: true
    };
    const testData: TOrder[] = [
      {
        ingredients: ['1', '2'],
        _id: '695a9ac9a64177001b325f71',
        status: 'done',
        name: 'Био-марсианский краторный бургер',
        createdAt: '2026-01-04T16:52:25.035Z',
        updatedAt: '2026-01-04T16:52:25.289Z',
        number: 100
      }
    ];
    const expectedState = {
      ...ordersInitialState,
      orderModalData: {
        ingredients: ['1', '2'],
        _id: '695a9ac9a64177001b325f71',
        status: 'done',
        name: 'Био-марсианский краторный бургер',
        createdAt: '2026-01-04T16:52:25.035Z',
        updatedAt: '2026-01-04T16:52:25.289Z',
        number: 100
      }
    };
    const newState = orderSliceReducer(
      initialState,
      getOrderByNumber.fulfilled(testData, 'test-id', 1)
    );
    expect(newState).toEqual(expectedState);
  });
  test('pending → устанавливает флаг orderRequest и очищает errorText', () => {
    const initialState = {
      ...ordersInitialState,
      errorText: 'Ошибка'
    };
    const expectedState = {
      ...ordersInitialState,
      orderRequest: true,
      errorText: ''
    };
    const newState = orderSliceReducer(
      initialState,
      getOrderByNumber.pending('test-id', 1)
    );
    expect(newState).toEqual(expectedState);
  });
  test('reject → устанавливает orderRequest и записывает ошибку в errorText', () => {
    const initialState = {
      ...ordersInitialState,
      orderRequest: true,
      errorText: ''
    };
    const expectedState = {
      ...ordersInitialState,
      orderRequest: false,
      errorText: 'Что-то пошло не так'
    };
    const err = new Error('Что-то пошло не так');
    const newState = orderSliceReducer(
      initialState,
      getOrderByNumber.rejected(err, 'test-id', 1)
    );
    expect(newState).toEqual(expectedState);
  });
});
