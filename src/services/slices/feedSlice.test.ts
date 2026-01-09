import { describe, test, expect } from '@jest/globals';

import feedSliceReducer, {
  getFeeds,
  TFeedState,
  feedInitialState
} from './feedsSlice';

describe(' Тестирование среза feedSlice', () => {
  test('getFeeds.pending → сбрасывает текст ошибки', () => {
    const initialState: TFeedState = {
      ...feedInitialState,
      errorText: 'Ошибка'
    };
    const newState: TFeedState = feedSliceReducer(
      initialState,
      getFeeds.pending('')
    );
    expect(newState).toEqual(feedInitialState);
  });
  test('getFeeds.fulfilled → устанавливает orders', () => {
    const initialState: TFeedState = {
      ...feedInitialState
    };
    const testData = {
      success: true,
      orders: [
        {
          _id: '695e156ba64177001b3265bc',
          ingredients: [
            '643d69a5c3f7b9001cfa093d',
            '643d69a5c3f7b9001cfa0940',
            '643d69a5c3f7b9001cfa093d'
          ],
          status: 'done',
          name: 'Метеоритный флюоресцентный бургер',
          createdAt: '2026-01-07T08:12:27.784Z',
          updatedAt: '2026-01-07T08:12:28.032Z',
          number: 98523
        },
        {
          _id: '695e14a6a64177001b3265b8',
          ingredients: [
            '643d69a5c3f7b9001cfa093c',
            '643d69a5c3f7b9001cfa093e',
            '643d69a5c3f7b9001cfa093e',
            '643d69a5c3f7b9001cfa093e',
            '643d69a5c3f7b9001cfa093e',
            '643d69a5c3f7b9001cfa093e',
            '643d69a5c3f7b9001cfa093c'
          ],
          status: 'done',
          name: 'Люминесцентный краторный бургер',
          createdAt: '2026-01-07T08:09:10.252Z',
          updatedAt: '2026-01-07T08:09:10.448Z',
          number: 98522
        },
        {
          _id: '695e10e8a64177001b3265b4',
          ingredients: [
            '643d69a5c3f7b9001cfa093d',
            '643d69a5c3f7b9001cfa0940',
            '643d69a5c3f7b9001cfa0940',
            '643d69a5c3f7b9001cfa0940',
            '643d69a5c3f7b9001cfa093d'
          ],
          status: 'done',
          name: 'Метеоритный флюоресцентный бургер',
          createdAt: '2026-01-07T07:53:12.850Z',
          updatedAt: '2026-01-07T07:53:13.236Z',
          number: 98521
        }
      ],
      total: 100,
      totalToday: 3
    };
    const expectedState: TFeedState = {
      orders: [
        {
          _id: '695e156ba64177001b3265bc',
          ingredients: [
            '643d69a5c3f7b9001cfa093d',
            '643d69a5c3f7b9001cfa0940',
            '643d69a5c3f7b9001cfa093d'
          ],
          status: 'done',
          name: 'Метеоритный флюоресцентный бургер',
          createdAt: '2026-01-07T08:12:27.784Z',
          updatedAt: '2026-01-07T08:12:28.032Z',
          number: 98523
        },
        {
          _id: '695e14a6a64177001b3265b8',
          ingredients: [
            '643d69a5c3f7b9001cfa093c',
            '643d69a5c3f7b9001cfa093e',
            '643d69a5c3f7b9001cfa093e',
            '643d69a5c3f7b9001cfa093e',
            '643d69a5c3f7b9001cfa093e',
            '643d69a5c3f7b9001cfa093e',
            '643d69a5c3f7b9001cfa093c'
          ],
          status: 'done',
          name: 'Люминесцентный краторный бургер',
          createdAt: '2026-01-07T08:09:10.252Z',
          updatedAt: '2026-01-07T08:09:10.448Z',
          number: 98522
        },
        {
          _id: '695e10e8a64177001b3265b4',
          ingredients: [
            '643d69a5c3f7b9001cfa093d',
            '643d69a5c3f7b9001cfa0940',
            '643d69a5c3f7b9001cfa0940',
            '643d69a5c3f7b9001cfa0940',
            '643d69a5c3f7b9001cfa093d'
          ],
          status: 'done',
          name: 'Метеоритный флюоресцентный бургер',
          createdAt: '2026-01-07T07:53:12.850Z',
          updatedAt: '2026-01-07T07:53:13.236Z',
          number: 98521
        }
      ],
      total: 100,
      totalToday: 3,
      errorText: ''
    };
    const newState: TFeedState = feedSliceReducer(
      initialState,
      getFeeds.fulfilled(testData, 'testId')
    );
    expect(newState).toEqual(expectedState);
  });
  test('getFeeds.rejected → записывает ошибку в errorText', () => {
    const err = new Error('Что-то пошло не так');
    const expectedState: TFeedState = {
      ...feedInitialState,
      errorText: 'Что-то пошло не так'
    };
    const newState: TFeedState = feedSliceReducer(
      feedInitialState,
      getFeeds.rejected(err, 'test-id', undefined)
    );
    expect(newState).toEqual(expectedState);
  });
});
