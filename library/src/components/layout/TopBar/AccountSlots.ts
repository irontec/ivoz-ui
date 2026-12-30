import { ReactNode } from 'react';

export interface AccountSlots {
  renderAvatar?: (avatar: ReactNode) => ReactNode;
  accountMenuItems?: ReactNode;
}
