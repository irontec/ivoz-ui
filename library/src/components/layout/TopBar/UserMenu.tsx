import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  ButtonBase,
  ListItemIcon,
  ListItemText,
  MenuItem,
} from '@mui/material';
import { useState } from 'react';
import { StyledTopBarMenu } from './TopBarMenu.styles';
import AccountIdentity from './AccountIdentity';
import { AccountSlots } from './AccountSlots';
import useAccountActions from './useAccountActions';
import useUsername from './useUsername';

interface UserMenuProps {
  accountBadge?: AccountSlots['accountBadge'];
  extraItems?: React.ReactNode;
}

const KEEP_OPEN = 'keep-open';

const UserMenuTitle = ({ children }: { children: React.ReactNode }) => (
  <li className='account-header' role='presentation'>
    {children}
  </li>
);
UserMenuTitle.muiSkipListHighlight = true;

const AccountExtras = ({ children }: { children: React.ReactNode }) => (
  <li className={KEEP_OPEN} role='presentation'>
    <ul className='account-extras'>{children}</ul>
  </li>
);
AccountExtras.muiSkipListHighlight = true;

export default function UserMenu(props: UserMenuProps): JSX.Element {
  const { accountBadge, extraItems } = props;
  const username = useUsername();
  const { actions, aboutDialog } = useAccountActions();

  const [anchorElUser, setAnchorElUser] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorElUser);

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  return (
    <>
      <ButtonBase
        className='account'
        aria-label={username}
        title={username}
        aria-haspopup='menu'
        aria-expanded={open}
        onClick={handleOpenUserMenu}
      >
        <AccountIdentity username={username} accountBadge={accountBadge} />
        <ExpandMoreIcon className='account-chevron' />
      </ButtonBase>
      <StyledTopBarMenu
        anchorEl={anchorElUser}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        open={open}
        onClose={handleCloseUserMenu}
        onClick={(event) => {
          const target = event.target as HTMLElement;
          if (!target.closest(`.${KEEP_OPEN}`)) {
            handleCloseUserMenu();
          }
        }}
      >
        {[
          <UserMenuTitle key='title'>{username}</UserMenuTitle>,
          ...(extraItems
            ? [<AccountExtras key='extras'>{extraItems}</AccountExtras>]
            : []),
          ...actions.map(({ key, Icon, label, onClick }) => (
            <MenuItem key={key} onClick={onClick}>
              <ListItemIcon>
                <Icon />
              </ListItemIcon>
              <ListItemText>{label}</ListItemText>
            </MenuItem>
          )),
        ]}
      </StyledTopBarMenu>
      {aboutDialog}
    </>
  );
}
