import { expect, test, describe } from '@jest/globals';

import { rootReducer } from './store';
import { ingredientsInitialState } from './slices/burgerIngredientsSlice';
import { constructorInitialState } from './slices/burgerConstructorSlice';
import { ordersInitialState } from './slices/ordersSlice';
import { feedInitialState } from './slices/feedsSlice';
import { userInitialState } from './slices/userSlice';

describe('rootReducer', () => {
  test('должен вернуть корректное начальное состояние при неизвестном экшене', () => {
    const state = rootReducer(undefined, { type: 'UNKNOWN_ACTION' });

    expect(state).toEqual({
      ingredients: ingredientsInitialState,
      burgerConstructor: constructorInitialState,
      orders: ordersInitialState,
      feed: feedInitialState,
      user: userInitialState
    });
  });
});
