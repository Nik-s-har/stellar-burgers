import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { v4 as uuid } from 'uuid';
import { TIngredient, TConstructorIngredient } from '@utils-types';
import type { RootState } from '../../services/store';
import { orderBurger } from '@thunk';

export type ConstructorState = {
  bun: TConstructorIngredient;
  ingredients: TConstructorIngredient[];
};

export const constructorInitialState: ConstructorState = {
  bun: {
    _id: '',
    name: '',
    type: '',
    proteins: 0,
    fat: 0,
    carbohydrates: 0,
    calories: 0,
    price: 0,
    image: '',
    image_large: '',
    image_mobile: '',
    id: ''
  },
  ingredients: []
};

const burgerConstructorSlice = createSlice({
  name: 'burgerConstructor',
  initialState: constructorInitialState,
  reducers: {
    addToConstructor: {
      reducer: (state, { payload }: PayloadAction<TConstructorIngredient>) => {
        if (payload.type === 'bun') {
          state.bun = payload;
        } else {
          state.ingredients.push(payload);
        }
      },
      prepare: (ingredient: TIngredient) => ({
        payload: { ...ingredient, id: uuid() }
      })
    },
    moveUp: (state, action: PayloadAction<number>) => {
      const element = state.ingredients.splice(action.payload, 1);
      state.ingredients.splice(action.payload - 1, 0, element[0]);
    },
    moveDown: (state, action: PayloadAction<number>) => {
      const element = state.ingredients.splice(action.payload, 1);
      state.ingredients.splice(action.payload + 1, 0, element[0]);
    },
    deleteItem: (state, action: PayloadAction<number>) => {
      state.ingredients.splice(action.payload, 1);
    },
    clear: (state) => {
      state.bun = constructorInitialState.bun;
      state.ingredients = [];
    }
  },
  extraReducers: (builder) => {
    builder.addCase(orderBurger.fulfilled, (state) => {
      state.bun = constructorInitialState.bun;
      state.ingredients = [];
    });
  }
});

export const { addToConstructor, moveUp, moveDown, deleteItem, clear } =
  burgerConstructorSlice.actions;
export const selectConstructorState = (state: RootState) =>
  state.burgerConstructor;
export default burgerConstructorSlice.reducer;
