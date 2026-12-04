import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import LogoutIcon from '@mui/icons-material/Logout';
import {
  ButtonBase,
  ListItemIcon,
  ListItemText,
  MenuItem,
} from '@mui/material';
import { useState } from 'react';
import { StyledTopBarMenu } from './TopBarMenu.styles';
import _ from '../../../services/translations/translate';
import AccountAvatar from './AccountAvatar';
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
  const { openAbout, logout, aboutDialog } = useAccountActions();

  const [anchorElUser, setAnchorElUser] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorElUser);

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  return (
    <div className='user-menu'>
      <ButtonBase
        className='account'
        aria-label={username}
        aria-haspopup='menu'
        aria-expanded={open}
        onClick={handleOpenUserMenu}
      >
        <AccountAvatar username={username} accountBadge={accountBadge} />
        <span className='account-name'>{username}</span>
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
          if (!(event.target as HTMLElement).closest(`.${KEEP_OPEN}`)) {
            handleCloseUserMenu();
          }
        }}
      >
        <UserMenuTitle>{username}</UserMenuTitle>
        {extraItems && <AccountExtras>{extraItems}</AccountExtras>}
        <MenuItem onClick={openAbout}>
          <ListItemIcon>
            <InfoOutlinedIcon />
          </ListItemIcon>
          <ListItemText>{_('About')}</ListItemText>
        </MenuItem>
        <MenuItem onClick={logout}>
          <ListItemIcon>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText>{_('Logout')}</ListItemText>
        </MenuItem>
      </StyledTopBarMenu>
      {aboutDialog}
    </div>
  );
}
