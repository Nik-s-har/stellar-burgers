import { FC, useMemo, useEffect } from 'react';
import { useSelector, useDispatch } from '../../services/store';
import { useParams } from 'react-router-dom';
import { Preloader } from '../ui/preloader';
import { OrderInfoUI } from '../ui/order-info';
import { TIngredient } from '@utils-types';
import { selectOrderByNumber } from '../../services/selector';
import { selectAllIngredients } from '@slices/index';
import { getOrderByNumber } from '@thunk';

export const OrderInfo: FC = () => {
  /** TODO: взять переменные orderData и ingredients из стора */
  const dispatch = useDispatch();
  const { number } = useParams();
  if (!number) return;
  const orderData = useSelector(selectOrderByNumber(number));
  const allIngredients = useSelector(selectAllIngredients);
  const numberDigital = +number;
  useEffect(() => {
    if (!orderData && numberDigital) {
      dispatch(getOrderByNumber(numberDigital));
    }
  }, [dispatch, number]);

  const ingredients = useMemo(
    () =>
      orderData
        ? orderData.ingredients
            .map((id) => allIngredients.find((item) => item._id === id))
            .filter((item): item is TIngredient => Boolean(item))
        : [],
    [orderData, allIngredients]
  );
  /* Готовим данные для отображения */
  const orderInfo = useMemo(() => {
    if (!orderData || !ingredients.length) return null;

    const date = new Date(orderData.createdAt);

    type TIngredientsWithCount = {
      [key: string]: TIngredient & { count: number };
    };

    const ingredientsInfo = orderData.ingredients.reduce(
      (acc: TIngredientsWithCount, item) => {
        if (!acc[item]) {
          const ingredient = ingredients.find((ing) => ing._id === item);
          if (ingredient) {
            acc[item] = {
              ...ingredient,
              count: 1
            };
          }
        } else {
          acc[item].count++;
        }

        return acc;
      },
      {}
    );

    const total = Object.values(ingredientsInfo).reduce(
      (acc, item) => acc + item.price * item.count,
      0
    );

    return {
      ...orderData,
      ingredientsInfo,
      date,
      total
    };
  }, [orderData, ingredients]);

  if (!orderInfo) {
    return <Preloader />;
  }

  return <OrderInfoUI orderInfo={orderInfo} />;
};
