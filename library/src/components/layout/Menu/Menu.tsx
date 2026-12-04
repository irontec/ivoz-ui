import { Box, Drawer } from '@mui/material';
import { useEffect } from 'react';
import { useStoreActions } from 'store';
import { AccountSlots } from '../TopBar/AccountSlots';
import AccountFooter from '../TopBar/AccountFooter';
import AccountHeader from '../TopBar/AccountHeader';
import MenuContent, { MenuContentProps } from './MenuContent';
import useMenuLayout from './useMenuLayout';

export type MenuProps = MenuContentProps &
  AccountSlots & {
    loggedIn?: boolean;
  };

export default function Menu(props: MenuProps): JSX.Element | null {
  const { loggedIn, accountBadge, accountMenuItems, ...contentProps } = props;
  const { mobile, hidden, toggleVisibility } = useMenuLayout();
  const hide = useStoreActions((actions) => actions.menu.hide);

  useEffect(() => {
    if (!mobile && !hidden) {
      hide();
    }
  }, [mobile, hidden, hide]);

  if (!mobile) {
    return <MenuContent {...contentProps} />;
  }

  return (
    <Drawer
      anchor='left'
      open={!hidden}
      onClose={() => {
        toggleVisibility();
      }}
    >
      <Box className='drawer-body'>
        {loggedIn && (
          <AccountHeader
            accountBadge={accountBadge}
            accountMenuItems={accountMenuItems}
          />
        )}
        <MenuContent {...contentProps} />
        {loggedIn && <AccountFooter />}
      </Box>
    </Drawer>
  );
}
