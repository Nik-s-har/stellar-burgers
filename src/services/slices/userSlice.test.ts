import { describe, test, expect } from '@jest/globals';

import userSliceReducer, { userInitialState } from './userSlice';
import {
  loginUser,
  registerUser,
  logoutUser,
  updateUser,
  checkUserAuth
} from '@thunk';

describe('Тестирование среза userSlice', () => {
  test('loginUser.fulfilled → устанавливает data и флаги isAuthenticated, isAuthChecked', () => {
    const initialState = {
      ...userInitialState,
      loginUserRequest: true
    };
    const testData = {
      email: 'nick762@yandex.ru',
      name: 'Тестовый пользователь'
    };
    const args = {
      email: 'nick762@yandex.ru',
      password: '123'
    };
    const expectedState = {
      ...userInitialState,
      data: {
        email: 'nick762@yandex.ru',
        name: 'Тестовый пользователь'
      },
      isAuthenticated: true,
      isAuthChecked: true
    };
    const newState = userSliceReducer(
      initialState,
      loginUser.fulfilled(testData, 'test-id', args)
    );
    expect(newState).toEqual(expectedState);
  });
  test('registerUser.fulfilled → устанавливает data и флаги isAuthenticated, isAuthChecked', () => {
    const initialState = {
      ...userInitialState,
      loginUserRequest: true
    };
    const testData = {
      email: 'nick762@yandex.ru',
      name: 'Тестовый пользователь'
    };
    const args = {
      email: 'nick762@yandex.ru',
      password: '123',
      name: 'Тестовый пользователь'
    };
    const expectedState = {
      ...userInitialState,
      data: {
        email: 'nick762@yandex.ru',
        name: 'Тестовый пользователь'
      },
      isAuthenticated: true,
      isAuthChecked: true
    };
    const newState = userSliceReducer(
      initialState,
      registerUser.fulfilled(testData, 'test-id', args)
    );
    expect(newState).toEqual(expectedState);
  });
  test('logoutUser.fulfilled → устанавливает флаг isAuthChecked и сбрасывает флаг loginUserRequest', () => {
    const initialState = {
      ...userInitialState,
      loginUserRequest: true
    };
    const expectedState = {
      ...userInitialState,
      isAuthChecked: true
    };
    const newState = userSliceReducer(
      initialState,
      logoutUser.fulfilled(undefined, 'test-id', undefined)
    );
    expect(newState).toEqual(expectedState);
  });
  test('updateUser.fulfilled → устанавливает флаги isAuthChecked, isAuthenticated, сбрасывает флаг loginUserRequest, меняет содержимое поля data', () => {
    const initialState = {
      ...userInitialState,
      loginUserRequest: true,
      data: {
        email: 'nick762@yandex.ru',
        name: 'Тестовый пользователь'
      }
    };
    const testData = {
      email: 'nick762@yandex.ru',
      name: 'Николай'
    };
    const args = {
      name: 'Николай'
    };
    const expectedState = {
      isAuthChecked: true,
      isAuthenticated: true,
      data: {
        email: 'nick762@yandex.ru',
        name: 'Николай'
      },
      loginUserRequest: false,
      errorText: ''
    };
    const newState = userSliceReducer(
      initialState,
      updateUser.fulfilled(testData, 'test-id', args)
    );
    expect(newState).toEqual(expectedState);
  });
  test('checkUserAuth.fulfilled → устанавливает флаги isAuthChecked, isAuthenticated, сбрасывает флаг loginUserRequest, устанавливает поле data', () => {
    const initialState = {
      ...userInitialState,
      loginUserRequest: true
    };
    const testData = {
      email: 'nick762@yandex.ru',
      name: 'Тестовый пользователь'
    };
    const expectedState = {
      isAuthChecked: true,
      isAuthenticated: true,
      data: {
        email: 'nick762@yandex.ru',
        name: 'Тестовый пользователь'
      },
      loginUserRequest: false,
      errorText: ''
    };
    const newState = userSliceReducer(
      initialState,
      checkUserAuth.fulfilled(testData, 'test-id', undefined)
    );
    expect(newState).toEqual(expectedState);
  });
  test('pending устанавливает флаг loginUserRequest и очищает errorText', () => {
    const initialState = {
      ...userInitialState,
      errorText: 'Ошибка'
    };
    const expectedState = {
      ...userInitialState,
      loginUserRequest: true,
      errorText: ''
    };
    const newState = userSliceReducer(
      initialState,
      checkUserAuth.pending('test-id')
    );
    expect(newState).toEqual(expectedState);
  });
  test('reject сбрасывает флаг loginUserRequest, устанавливает флаг isAuthChecked и сохраняет ошибку в errorText', () => {
    const err = new Error('Что-то пошло не так');
    const initialState = {
      ...userInitialState,
      loginUserRequest: true
    };
    const expectedState = {
      ...userInitialState,
      loginUserRequest: false,
      isAuthChecked: true,
      errorText: 'Что-то пошло не так'
    };
    const newState = userSliceReducer(
      initialState,
      checkUserAuth.rejected(err, 'test-id')
    );
    expect(newState).toEqual(expectedState);
  });
});
