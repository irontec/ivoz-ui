import { Box } from '@mui/material';
import { LightButton } from '../../shared/Button/Button.styles';
import AboutDialog from './AboutDialog';
import useAccountActions from './useAccountActions';

export default function AccountFooter(): JSX.Element {
  const { actions, aboutOpen, closeAbout } = useAccountActions();

  return (
    <Box className='account-footer'>
      {actions.map(({ key, Icon, label, onClick }) => (
        <LightButton key={key} startIcon={<Icon />} onClick={onClick}>
          {label}
        </LightButton>
      ))}

      <AboutDialog open={aboutOpen} onClose={closeAbout} />
    </Box>
  );
}
