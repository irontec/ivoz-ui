import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  IconButton,
  ListItemIcon,
  ListItemText,
  MenuItem,
} from '@mui/material';
import { useState } from 'react';
import { useStoreActions, useStoreState } from 'store';
import { useTranslation } from 'react-i18next';
import _ from '../../../services/translations/translate';
import { SolidButton } from '../../shared/Button/Button.styles';
import Logo from '../Menu/Logo';
import useMenuLayout from '../Menu/useMenuLayout';
import LanguageSelector from './LanguageSelector';
import UserMenu from './UserMenu';

export interface TopBarProps {
  loggedIn: boolean;
}

export default function TopBar(props: TopBarProps): JSX.Element {
  const { loggedIn } = props;
  const [aboutOpen, setAboutOpen] = useState(false);
  const { t: translate } = useTranslation();

  const { mobile, open: menuOpen, toggle: toggleMenu } = useMenuLayout();
  const resetAuth = useStoreActions((actions) => actions.auth.resetAll);

  const logo = useStoreState((state) => state.theme.logo);
  const version = useStoreState((state) => state.aboutInfo.version);
  const lastUpdated = useStoreState((state) => state.aboutInfo.lastUpdated);
  const commit = useStoreState((state) => state.aboutInfo.commit);

  const toggleAbout = () => {
    setAboutOpen(!aboutOpen);
  };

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

      {loggedIn && (
        <Box className='end'>
          <LanguageSelector />

          <UserMenu>
            <MenuItem key='about' onClick={toggleAbout}>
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

      {aboutOpen && (
        <Dialog
          open={aboutOpen}
          onClose={toggleAbout}
          keepMounted
          aria-labelledby='dialog-about'
          aria-describedby='dialog-about'
        >
          <CloseRoundedIcon className='close-icon' onClick={toggleAbout} />
          <DialogContent className='dialog-about'>
            <img src={logo || './logo.svg'} className='logo' />
            <p>
              {_('Version')}: {version} ({commit}) <br />
              {_('Last update')}: {lastUpdated}
            </p>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 1,
              }}
              className='logo'
            >
              Powered by <Logo />
            </Box>
            <p>©{new Date().getFullYear()} Irontec | All rights reserved</p>
          </DialogContent>
          <DialogActions>
            <SolidButton onClick={toggleAbout} sx={{ width: '100%' }}>
              {_('ACCEPT')}
            </SolidButton>
          </DialogActions>
        </Dialog>
      )}
    </Box>
  );
}
