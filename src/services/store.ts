import { configureStore, combineReducers } from '@reduxjs/toolkit';
import ingredientsReducer from './slices/burgerIngredientsSlice';
import constructorReducer from './slices/burgerConstructorSlice';
import ordersReducer from './slices/ordersSlice';
import feedReducer from './slices/feedsSlice';
import userReduser from './slices/userSlice';

import {
  TypedUseSelectorHook,
  useDispatch as dispatchHook,
  useSelector as selectorHook
} from 'react-redux';

//const rootReducer = () => {}; // Заменить на импорт настоящего редьюсера
export const rootReducer = combineReducers({
  ingredients: ingredientsReducer,
  burgerConstructor: constructorReducer,
  orders: ordersReducer,
  feed: feedReducer,
  user: userReduser
});

const store = configureStore({
  reducer: rootReducer,
  devTools: process.env.NODE_ENV !== 'production'
});

export type RootState = ReturnType<typeof rootReducer>;

export type AppDispatch = typeof store.dispatch;

export const useDispatch: () => AppDispatch = () => dispatchHook();
export const useSelector: TypedUseSelectorHook<RootState> = selectorHook;

export default store;
