import {
  createSlice,
  createAsyncThunk,
  createSelector
} from '@reduxjs/toolkit';
import { TIngredient } from '@utils-types';
import type { RootState } from '../../services/store';
import { getIngredientsApi } from '@api';

// Thunk-функция для запроса данных
export const getIngredients = createAsyncThunk<
  TIngredient[],
  void,
  { rejectValue: string } // тип ошибки
>('ingredients/getIngredients', async (_, { rejectWithValue }) => {
  try {
    const data = await getIngredientsApi();
    return data;
  } catch (err) {
    return rejectWithValue(
      err instanceof Error ? err.message : 'Unknown error'
    );
  }
});

export type IngredientsState = {
  isIngrediensLoading: boolean;
  buns: TIngredient[];
  mains: TIngredient[];
  sauces: TIngredient[];
  errorText: string;
};

export const ingredientsInitialState: IngredientsState = {
  isIngrediensLoading: false,
  buns: [],
  mains: [],
  sauces: [],
  errorText: ''
};

const burgerIngredientsSlice = createSlice({
  name: 'ingredients',
  initialState: ingredientsInitialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getIngredients.pending, (state) => {
        state.isIngrediensLoading = true;
        state.errorText = '';
      })
      .addCase(getIngredients.fulfilled, (state, action) => {
        state.isIngrediensLoading = false;

        state.buns = action.payload.filter((i) => i.type === 'bun');
        state.mains = action.payload.filter((i) => i.type === 'main');
        state.sauces = action.payload.filter((i) => i.type === 'sauce');
      })
      .addCase(getIngredients.rejected, (state, action) => {
        state.isIngrediensLoading = false;
        state.errorText =
          action.payload ?? action.error.message ?? 'Unknown error';
      });
  }
});

export const selectIsIngredientsLoading = (state: RootState) =>
  state.ingredients.isIngrediensLoading;
export const selectBuns = (state: RootState) => state.ingredients.buns;
export const selectMains = (state: RootState) => state.ingredients.mains;
export const selectSauces = (state: RootState) => state.ingredients.sauces;
export const selectAllIngredients = createSelector(
  [selectBuns, selectMains, selectSauces],
  (buns, mains, sauces) => [...buns, ...mains, ...sauces]
);
export const selectIngredientData = (_id: string | undefined) =>
  createSelector([selectAllIngredients], (allIngredients) =>
    allIngredients.find((item) => item._id === _id)
  );
export default burgerIngredientsSlice.reducer;
