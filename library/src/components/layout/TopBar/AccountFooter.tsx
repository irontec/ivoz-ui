import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import LogoutIcon from '@mui/icons-material/Logout';
import { Box } from '@mui/material';
import _ from '../../../services/translations/translate';
import { LightButton } from '../../shared/Button/Button.styles';
import useAccountActions from './useAccountActions';

export default function AccountFooter(): JSX.Element {
  const { openAbout, logout, aboutDialog } = useAccountActions();

  return (
    <Box className='account-footer'>
      <LightButton
        className='about-button'
        startIcon={<InfoOutlinedIcon />}
        onClick={openAbout}
      >
        {_('About')}
      </LightButton>
      <LightButton
        className='logout-button'
        startIcon={<LogoutIcon />}
        onClick={logout}
      >
        {_('Logout')}
      </LightButton>

      {aboutDialog}
    </Box>
  );
}
