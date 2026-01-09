import { createSlice, isRejected, isPending } from '@reduxjs/toolkit';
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

export const userInitialState: TUserState = {
  isAuthChecked: false,
  isAuthenticated: false,
  data: null,
  loginUserRequest: false,
  errorText: ''
};

export const userSlice = createSlice({
  name: 'user',
  initialState: userInitialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loginUserRequest = false;
        state.isAuthenticated = true;
        state.isAuthChecked = true;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loginUserRequest = false;
        state.isAuthenticated = true;
        state.isAuthChecked = true;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.data = null;
        state.loginUserRequest = false;
        state.isAuthenticated = false;
        state.isAuthChecked = true;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loginUserRequest = false;
        state.isAuthenticated = true;
        state.isAuthChecked = true;
      })
      .addCase(checkUserAuth.fulfilled, (state, action) => {
        state.data = action.payload ?? null;
        state.loginUserRequest = false;
        state.isAuthenticated = true;
        state.isAuthChecked = true;
      })
      .addMatcher(
        isPending(
          loginUser,
          registerUser,
          logoutUser,
          updateUser,
          checkUserAuth
        ),
        (state) => {
          state.loginUserRequest = true;
          state.errorText = '';
        }
      )
      .addMatcher(
        isRejected(
          loginUser,
          registerUser,
          logoutUser,
          updateUser,
          checkUserAuth
        ),
        (state, action: any) => {
          state.loginUserRequest = false;
          state.isAuthChecked = true;
          state.errorText =
            action.payload ?? action.error.message ?? 'Неизвестная ошибка';
        }
      );
  }
});

export const selectErrorText = (state: RootState) => state.user.errorText;
export const selectIsAuthChecked = (state: RootState) =>
  state.user.isAuthChecked;
export const selectIsAuthenticated = (state: RootState) =>
  state.user.isAuthenticated;
export const selectUserData = (state: RootState) => state.user.data;

export default userSlice.reducer;
