import { FC } from 'react';
import { AppHeaderUI } from '@ui';
import { useSelector } from '../../services';
import { selectUserData } from '@slices/index';

export const AppHeader: FC = () => {
  const userName = useSelector(selectUserData)?.name;

  return <AppHeaderUI userName={userName ? userName : ''} />;
};
