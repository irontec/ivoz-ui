import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import LogoutIcon from '@mui/icons-material/Logout';
import PersonIcon from '@mui/icons-material/Person';
import {
  ButtonBase,
  ListItemIcon,
  ListItemText,
  MenuItem,
} from '@mui/material';
import { useState } from 'react';
import { useStoreActions } from 'store';
import { StyledTopBarMenu } from './TopBarMenu.styles';
import _ from '../../../services/translations/translate';
import { useStoreState } from 'store';
import parseJwt from '../parseJwt';

interface UserMenuProps {
  children?: React.ReactNode;
}

const AccountHeader = ({ children }: { children: React.ReactNode }) => (
  <li className='account-header' role='presentation'>
    {children}
  </li>
);
AccountHeader.muiSkipListHighlight = true;

export default function UserMenu(props: UserMenuProps): JSX.Element {
  const { children } = props;
  const resetAuth = useStoreActions((actions) => actions.auth.resetAll);
  const token = useStoreState((state) => state.auth.token as string);
  const tokenPayload = parseJwt(token);
  const username = tokenPayload.username;

  const handleLogout = () => {
    resetAuth();
  };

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
        <span className='account-avatar'>
          <PersonIcon />
        </span>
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
        onClick={handleCloseUserMenu}
      >
        <AccountHeader>{username}</AccountHeader>
        {children || (
          <MenuItem key='logout' onClick={handleLogout}>
            <ListItemIcon>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText>{_('Logout')}</ListItemText>
          </MenuItem>
        )}
      </StyledTopBarMenu>
    </div>
  );
}
