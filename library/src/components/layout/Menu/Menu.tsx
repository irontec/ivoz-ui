import { Box, Drawer } from '@mui/material';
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
  const { loggedIn, renderAvatar, accountMenuItems, ...contentProps } = props;
  const { mobile, hidden } = useMenuLayout();
  const hide = useStoreActions((actions) => actions.menu.hide);

  if (!mobile) {
    return <MenuContent {...contentProps} />;
  }

  return (
    <Drawer anchor='left' open={!hidden} onClose={() => hide()}>
      <Box className='drawer-body'>
        {loggedIn && (
          <AccountHeader
            renderAvatar={renderAvatar}
            accountMenuItems={accountMenuItems}
          />
        )}
        <MenuContent {...contentProps} />
        {loggedIn && <AccountFooter />}
      </Box>
    </Drawer>
  );
}
