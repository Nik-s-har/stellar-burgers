import { Preloader } from '@ui';
import { FeedUI } from '@ui-pages';
import { TOrder } from '@utils-types';
import { FC } from 'react';
import { useNavigate } from 'react-router-dom';

import { useSelector } from '../../services/store';
import { selectOrders } from '@slices/index';

export const Feed: FC = () => {
  const navigate = useNavigate();
  /** TODO: взять переменную из стора */
  const orders: TOrder[] = useSelector(selectOrders);

  if (!orders.length) {
    return <Preloader />;
  }
  return (
    <FeedUI
      orders={orders}
      handleGetFeeds={() => {
        navigate('/feed');
      }}
    />
  );
};
