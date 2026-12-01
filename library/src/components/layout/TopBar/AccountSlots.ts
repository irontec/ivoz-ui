import { ReactNode } from 'react';

export type AccountBadgeColor = 'success' | 'error' | 'warning' | 'info';

export interface AccountSlots {
  accountBadge?: { color: AccountBadgeColor };
  accountMenuItems?: ReactNode;
}
