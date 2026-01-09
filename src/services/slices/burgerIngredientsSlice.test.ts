import { describe, test, expect } from '@jest/globals';
import { TIngredient } from '@utils-types';
import burgerIngredientsReducer, {
  //initialState,
  getIngredients,
  IngredientsState
} from './burgerIngredientsSlice';

describe('Тестирование слайса burgerIngredientsSlice', () => {
  const initialState: IngredientsState = {
    isIngrediensLoading: false,
    buns: [],
    mains: [],
    sauces: [],
    errorText: ''
  };
  test('getIngredients.pending → устанавливает флаг isIngrediensLoading', () => {
    const init = {
      ...initialState,
      errorText: 'Ошибка'
    }
    const expectedState: IngredientsState = {
      ...initialState,
      isIngrediensLoading: true,
      errorText: ''
    }
    const newState = burgerIngredientsReducer(
      initialState,
      getIngredients.pending('')
    );
    expect(newState).toEqual(expectedState);
  });
  test('getIngredients.fulfilled → сбрасывает флаг isIngrediensLoading, заполняет buns, mains, sauces', () => {
    const initState = {
      ...initialState,
      isIngrediensLoading: true
    };
    const testData: TIngredient[] = [
      {
        _id: '1',
        name: 'Краторная булка N-200i',
        type: 'bun',
        proteins: 80,
        fat: 24,
        carbohydrates: 53,
        calories: 420,
        price: 1255,
        image: 'https://code.s3.yandex.net/react/code/bun-02.png',
        image_mobile: 'https://code.s3.yandex.net/react/code/bun-02-mobile.png',
        image_large: 'https://code.s3.yandex.net/react/code/bun-02-large.png'
      },
      {
        _id: '2',
        name: 'Биокотлета из марсианской Магнолии',
        type: 'main',
        proteins: 420,
        fat: 142,
        carbohydrates: 242,
        calories: 4242,
        price: 424,
        image: 'https://code.s3.yandex.net/react/code/meat-01.png',
        image_mobile:
          'https://code.s3.yandex.net/react/code/meat-01-mobile.png',
        image_large: 'https://code.s3.yandex.net/react/code/meat-01-large.png'
      },
      {
        _id: '3',
        name: 'Филе Люминесцентного тетраодонтимформа',
        type: 'main',
        proteins: 44,
        fat: 26,
        carbohydrates: 85,
        calories: 643,
        price: 988,
        image: 'https://code.s3.yandex.net/react/code/meat-03.png',
        image_mobile:
          'https://code.s3.yandex.net/react/code/meat-03-mobile.png',
        image_large: 'https://code.s3.yandex.net/react/code/meat-03-large.png'
      },
      {
        _id: '4',
        name: 'Соус Spicy-X',
        type: 'sauce',
        proteins: 30,
        fat: 20,
        carbohydrates: 40,
        calories: 30,
        price: 90,
        image: 'https://code.s3.yandex.net/react/code/sauce-02.png',
        image_mobile:
          'https://code.s3.yandex.net/react/code/sauce-02-mobile.png',
        image_large: 'https://code.s3.yandex.net/react/code/sauce-02-large.png'
      },
      {
        _id: '5',
        name: 'Соус фирменный Space Sauce',
        type: 'sauce',
        proteins: 50,
        fat: 22,
        carbohydrates: 11,
        calories: 14,
        price: 80,
        image: 'https://code.s3.yandex.net/react/code/sauce-04.png',
        image_mobile:
          'https://code.s3.yandex.net/react/code/sauce-04-mobile.png',
        image_large: 'https://code.s3.yandex.net/react/code/sauce-04-large.png'
      }
    ];
    const expectedState: IngredientsState = {
      isIngrediensLoading: false,
      buns: [
        {
          _id: '1',
          name: 'Краторная булка N-200i',
          type: 'bun',
          proteins: 80,
          fat: 24,
          carbohydrates: 53,
          calories: 420,
          price: 1255,
          image: 'https://code.s3.yandex.net/react/code/bun-02.png',
          image_mobile:
            'https://code.s3.yandex.net/react/code/bun-02-mobile.png',
          image_large: 'https://code.s3.yandex.net/react/code/bun-02-large.png'
        }
      ],
      mains: [
        {
          _id: '2',
          name: 'Биокотлета из марсианской Магнолии',
          type: 'main',
          proteins: 420,
          fat: 142,
          carbohydrates: 242,
          calories: 4242,
          price: 424,
          image: 'https://code.s3.yandex.net/react/code/meat-01.png',
          image_mobile:
            'https://code.s3.yandex.net/react/code/meat-01-mobile.png',
          image_large: 'https://code.s3.yandex.net/react/code/meat-01-large.png'
        },
        {
          _id: '3',
          name: 'Филе Люминесцентного тетраодонтимформа',
          type: 'main',
          proteins: 44,
          fat: 26,
          carbohydrates: 85,
          calories: 643,
          price: 988,
          image: 'https://code.s3.yandex.net/react/code/meat-03.png',
          image_mobile:
            'https://code.s3.yandex.net/react/code/meat-03-mobile.png',
          image_large: 'https://code.s3.yandex.net/react/code/meat-03-large.png'
        }
      ],
      sauces: [
        {
          _id: '4',
          name: 'Соус Spicy-X',
          type: 'sauce',
          proteins: 30,
          fat: 20,
          carbohydrates: 40,
          calories: 30,
          price: 90,
          image: 'https://code.s3.yandex.net/react/code/sauce-02.png',
          image_mobile:
            'https://code.s3.yandex.net/react/code/sauce-02-mobile.png',
          image_large:
            'https://code.s3.yandex.net/react/code/sauce-02-large.png'
        },
        {
          _id: '5',
          name: 'Соус фирменный Space Sauce',
          type: 'sauce',
          proteins: 50,
          fat: 22,
          carbohydrates: 11,
          calories: 14,
          price: 80,
          image: 'https://code.s3.yandex.net/react/code/sauce-04.png',
          image_mobile:
            'https://code.s3.yandex.net/react/code/sauce-04-mobile.png',
          image_large:
            'https://code.s3.yandex.net/react/code/sauce-04-large.png'
        }
      ],
      errorText: ''
    };
    const newState = burgerIngredientsReducer(
      initState,
      getIngredients.fulfilled(testData, '')
    );
    expect(newState).toEqual(expectedState);
  });
  test('getIngredients.rejected → сбрасывает флаг isIngrediensLoading, записывает ошибку в errorText', () => {
    const err = new Error('Что-то пошло не так');

    const expectedState = {
      ...initialState,
      errorText: 'Что-то пошло не так'
    };
    const newState = burgerIngredientsReducer(
      initialState,
      getIngredients.rejected(err, 'test-id', undefined)
    );
    expect(newState).toEqual(expectedState);
  });
});
