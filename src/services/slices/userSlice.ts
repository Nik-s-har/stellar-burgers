import { createSlice } from '@reduxjs/toolkit';
import { TUser } from '@utils-types';
import type { RootState } from '@store';
import {
  loginUser,
  registerUser,
  logoutUser,
  updateUser,
  checkUserAuth
} from '../thunk/userThunk';

type TUserState = {
  isAuthChecked: boolean; // флаг для статуса проверки токена пользователя
  isAuthenticated: boolean; //флаг для статуса авторизации
  data: TUser | null; // данные пользователя
  loginUserRequest: boolean; // флаг статуса
  errorText: string;
};

const initialState: TUserState = {
  isAuthChecked: false,
  isAuthenticated: false,
  data: null,
  loginUserRequest: false,
  errorText: ''
};

// type TErrorResponse = {
//   success?: boolean;
//   message: string;
// };

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loginUserRequest = true;
        state.errorText = '';
      })
      .addCase(loginUser.rejected, (state) => {
        state.loginUserRequest = false;
        state.isAuthChecked = true;
        state.errorText = 'Ошибка авторизации';
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loginUserRequest = false;
        state.isAuthenticated = true;
        state.isAuthChecked = true;
      })
      .addCase(registerUser.pending, (state) => {
        state.loginUserRequest = true;
        state.errorText = '';
      })
      .addCase(registerUser.rejected, (state) => {
        state.loginUserRequest = false;
        state.isAuthChecked = true;
        state.errorText = 'Ошибка регистрации';
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loginUserRequest = false;
        state.isAuthenticated = true;
        state.isAuthChecked = true;
      })
      .addCase(logoutUser.pending, (state) => {
        state.loginUserRequest = true;
        state.errorText = '';
      })
      .addCase(logoutUser.rejected, (state) => {
        state.loginUserRequest = false;
        state.isAuthChecked = true;
        state.errorText = 'Ошибка связи с сервером';
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.data = null;
        state.loginUserRequest = false;
        state.isAuthenticated = false;
        state.isAuthChecked = true;
      })
      .addCase(updateUser.pending, (state) => {
        state.loginUserRequest = true;
        state.errorText = '';
      })
      .addCase(updateUser.rejected, (state) => {
        state.loginUserRequest = false;
        state.isAuthChecked = true;
        state.errorText = 'Ошибка связи с сервером';
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loginUserRequest = false;
        state.isAuthenticated = true;
        state.isAuthChecked = true;
      })
      .addCase(checkUserAuth.pending, (state) => {
        state.loginUserRequest = true;
        state.errorText = '';
      })
      .addCase(checkUserAuth.rejected, (state) => {
        state.loginUserRequest = false;
        state.isAuthChecked = true;
        state.errorText = 'Ошибка';
      })
      .addCase(checkUserAuth.fulfilled, (state, action) => {
        state.data = action.payload ?? null;
        state.loginUserRequest = false;
        state.isAuthenticated = true;
        state.isAuthChecked = true;
      });
  }
});

export const selectErrorText = (state: RootState) => state.user.errorText;
export const selectIsAuthChecked = (state: RootState) =>
  state.user.isAuthChecked;
export const selectIsAuthenticated = (state: RootState) =>
  state.user.isAuthenticated;
export const selectUserData = (state: RootState) => state.user.data;

export default userSlice.reducer;
