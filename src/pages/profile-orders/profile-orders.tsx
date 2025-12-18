import { ProfileOrdersUI } from '@ui-pages';
import { TOrder } from '@utils-types';
import { FC, useEffect } from 'react';
import { useDispatch, useSelector } from '../../services/store';
import { selectOrdersHistory } from '@slices/index';
import { getOrders } from '@thunk';

export const ProfileOrders: FC = () => {
  /** TODO: взять переменную из стора */
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getOrders());
  }, [dispatch]);
  const orders: TOrder[] = useSelector(selectOrdersHistory);

  return <ProfileOrdersUI orders={orders} />;
};
