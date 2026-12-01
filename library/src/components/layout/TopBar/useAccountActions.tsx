import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import LogoutIcon from '@mui/icons-material/Logout';
import { useState } from 'react';
import { useStoreActions } from 'store';
import _ from '../../../services/translations/translate';
import AboutDialog from './AboutDialog';

export default function useAccountActions() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const resetAuth = useStoreActions((actions) => actions.auth.resetAll);
  const hideMenu = useStoreActions((actions) => actions.menu.hide);

  return {
    actions: [
      {
        key: 'about',
        Icon: InfoOutlinedIcon,
        label: _('About'),
        onClick: () => setAboutOpen(true),
      },
      {
        key: 'logout',
        Icon: LogoutIcon,
        label: _('Logout'),
        onClick: () => {
          hideMenu();
          resetAuth();
        },
      },
    ],
    aboutDialog: (
      <AboutDialog open={aboutOpen} onClose={() => setAboutOpen(false)} />
    ),
  };
}
