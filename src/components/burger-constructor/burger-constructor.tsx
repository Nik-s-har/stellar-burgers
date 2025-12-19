import { FC, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { TConstructorIngredient } from '@utils-types';
import { BurgerConstructorUI } from '@ui';

import { useSelector, useDispatch } from '../../services/store';
import { TOrder } from '@utils-types';
import { selectConstructorState, clear } from '@slices';
import { selectIsAuthenticated } from '@slices';
import {
  selectOrderRequest,
  selectOrderModalData,
  setOrderRequest,
  setOrderModalData
} from '@slices';
import { orderBurger } from '@thunk';

export const BurgerConstructor: FC = () => {
  /** TODO: взять переменные constructorItems, orderRequest и orderModalData из стора */
  const constructorItems = useSelector(selectConstructorState);
  const orderRequest = useSelector(selectOrderRequest);
  const orderData = useSelector(selectOrderModalData);
  const isAuth = useSelector(selectIsAuthenticated);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onOrderClick = () => {
    if (!isAuth) {
      navigate('/login');
      return;
    }
    if (!constructorItems.bun._id || orderRequest) return;
    const ingredientsIds: string[] = [
      constructorItems.bun._id,
      ...constructorItems.ingredients.map((item) => item._id),
      constructorItems.bun._id
    ];
    dispatch(orderBurger(ingredientsIds));
  };
  const closeOrderModal = () => {
    dispatch(setOrderRequest(false));
    if (orderData) {
      dispatch(setOrderModalData(null));
      dispatch(clear());
    }
  };

  const price = useMemo(
    () =>
      (constructorItems.bun._id ? constructorItems.bun.price * 2 : 0) +
      constructorItems.ingredients.reduce(
        (s: number, v: TConstructorIngredient) => s + v.price,
        0
      ),
    [constructorItems]
  );

  return (
    <BurgerConstructorUI
      price={price}
      orderRequest={orderRequest}
      constructorItems={constructorItems}
      orderModalData={orderData}
      onOrderClick={onOrderClick}
      closeOrderModal={closeOrderModal}
    />
  );
};
