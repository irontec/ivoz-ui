import MenuIcon from '@mui/icons-material/Menu';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import { Box, IconButton } from '@mui/material';
import { ReactNode } from 'react';
import { useStoreState } from 'store';
import { useTranslation } from 'react-i18next';
import useMenuLayout from '../Menu/useMenuLayout';
import Brand from './Brand';
import { AccountSlots } from './AccountSlots';
import LanguageSelector from './LanguageSelector';
import UserMenu from './UserMenu';

export interface TopBarProps extends AccountSlots {
  loggedIn: boolean;
  subtitle?: ReactNode;
}

export default function TopBar(props: TopBarProps): JSX.Element {
  const { loggedIn, accountBadge, accountMenuItems, subtitle } = props;
  const { t: translate } = useTranslation();

  const { mobile, open: menuOpen, toggle: toggleMenu } = useMenuLayout();

  const logo = useStoreState((state) => state.theme.logo);

  return (
    <Box className='topbar'>
      <Box className='start'>
        {loggedIn && (
          <IconButton
            className='menu-toggle'
            aria-label={translate('Toggle side menu')}
            title={translate('Toggle side menu')}
            aria-expanded={menuOpen}
            onClick={toggleMenu}
          >
            {mobile ? <MenuIcon /> : <MenuOpenIcon />}
          </IconButton>
        )}
        <Brand
          logo={logo || './logo.svg'}
          alt={document.title}
          subtitle={subtitle}
        />
      </Box>

      {loggedIn && !mobile && (
        <Box className='end'>
          <LanguageSelector />

          <UserMenu accountBadge={accountBadge} extraItems={accountMenuItems} />
        </Box>
      )}
    </Box>
  );
}
