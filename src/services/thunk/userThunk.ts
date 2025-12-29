import { createAsyncThunk } from '@reduxjs/toolkit';
import { setCookie, getCookie, deleteCookie } from '../../utils/cookie';
import {
  TLoginData,
  TRegisterData,
  loginUserApi,
  registerUserApi,
  logoutApi,
  updateUserApi,
  getUserApi
} from '@api';

export const loginUser = createAsyncThunk(
  'user/loginUser',
  async (loginData: TLoginData, { rejectWithValue }) => {
    try {
      const data = await loginUserApi(loginData);
      if (!data?.success) {
        return rejectWithValue(data);
      }
      setCookie('accessToken', data.accessToken);
      localStorage.setItem('refreshToken', data.refreshToken);
      return data.user;
    } catch (err) {
      return rejectWithValue((err as Error).message || 'Unknown error');
    }
  }
);

export const registerUser = createAsyncThunk(
  'user/registerUser',
  async (registerData: TRegisterData, { rejectWithValue }) => {
    try {
      const data = await registerUserApi(registerData);
      if (!data?.success) {
        return rejectWithValue(data);
      }
      setCookie('accessToken', data.accessToken);
      localStorage.setItem('refreshToken', data.refreshToken);
      return data.user;
    } catch (err) {
      return rejectWithValue((err as Error).message || 'Unknown error');
    }
  }
);

export const logoutUser = createAsyncThunk(
  'user/logoutUser',
  async (_, { rejectWithValue }) => {
    try {
      const data = await logoutApi();
      if (!data?.success) {
        return rejectWithValue(data);
      }
      deleteCookie('accessToken');
      localStorage.removeItem('refreshToken');
    } catch (err) {
      return rejectWithValue((err as Error).message || 'Unknown error');
    }
  }
);

export const updateUser = createAsyncThunk(
  'user/updateUser',
  async (user: Partial<TRegisterData>, { rejectWithValue }) => {
    try {
      const data = await updateUserApi(user);
      if (!data?.success) {
        return rejectWithValue(data);
      }
      return data.user;
    } catch (err) {
      return rejectWithValue((err as Error).message || 'Unknown error');
    }
  }
);

export const checkUserAuth = createAsyncThunk(
  'user/checkUserAuth',
  async (_, { rejectWithValue }) => {
    try {
      const accessToken = getCookie('accessToken');
      if (!accessToken) return rejectWithValue('Пользователь неавторизован');
      const data = await getUserApi();
      if (!data?.success) {
        return rejectWithValue(data);
      }
      return data.user;
    } catch (err) {
      return rejectWithValue((err as Error).message || 'Unknown error');
    }
  }
);
