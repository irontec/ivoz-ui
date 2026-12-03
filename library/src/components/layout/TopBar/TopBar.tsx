import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import {
  Box,
  IconButton,
  ListItemIcon,
  ListItemText,
  MenuItem,
} from '@mui/material';
import { useState } from 'react';
import { useStoreActions, useStoreState } from 'store';
import { useTranslation } from 'react-i18next';
import _ from '../../../services/translations/translate';
import useMenuLayout from '../Menu/useMenuLayout';
import AboutDialog from './AboutDialog';
import { AccountSlots } from './AccountSlots';
import LanguageSelector from './LanguageSelector';
import UserMenu from './UserMenu';

export interface TopBarProps extends AccountSlots {
  loggedIn: boolean;
}

export default function TopBar(props: TopBarProps): JSX.Element {
  const { loggedIn, accountBadge, accountMenuItems } = props;
  const [aboutOpen, setAboutOpen] = useState(false);
  const { t: translate } = useTranslation();

  const { mobile, open: menuOpen, toggle: toggleMenu } = useMenuLayout();
  const resetAuth = useStoreActions((actions) => actions.auth.resetAll);

  const logo = useStoreState((state) => state.theme.logo);

  return (
    <Box className='topbar'>
      <Box className='start'>
        <IconButton
          className='menu-toggle'
          aria-label={translate('Toggle side menu')}
          title={translate('Toggle side menu')}
          aria-expanded={menuOpen}
          onClick={toggleMenu}
        >
          {mobile ? <MenuIcon /> : <MenuOpenIcon />}
        </IconButton>
        <img
          className='brand'
          src={logo || './logo.svg'}
          alt={document.title}
        />
      </Box>

      {loggedIn && !mobile && (
        <Box className='end'>
          <LanguageSelector />

          <UserMenu accountBadge={accountBadge} extraItems={accountMenuItems}>
            <MenuItem key='about' onClick={() => setAboutOpen(true)}>
              <ListItemIcon>
                <InfoOutlinedIcon />
              </ListItemIcon>
              <ListItemText>{_('About')}</ListItemText>
            </MenuItem>
            <MenuItem key='logout' onClick={() => resetAuth()}>
              <ListItemIcon>
                <LogoutIcon />
              </ListItemIcon>
              <ListItemText>{_('Logout')}</ListItemText>
            </MenuItem>
          </UserMenu>
        </Box>
      )}

      {loggedIn && !mobile && (
        <AboutDialog open={aboutOpen} onClose={() => setAboutOpen(false)} />
      )}
    </Box>
  );
}
