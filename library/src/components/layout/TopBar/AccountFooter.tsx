import { Box } from '@mui/material';
import { LightButton } from '../../shared/Button/Button.styles';
import useAccountActions from './useAccountActions';

export default function AccountFooter(): JSX.Element {
  const { actions, aboutDialog } = useAccountActions();

  return (
    <Box className='account-footer'>
      {actions.map(({ key, Icon, label, onClick }) => (
        <LightButton key={key} startIcon={<Icon />} onClick={onClick}>
          {label}
        </LightButton>
      ))}

      {aboutDialog}
    </Box>
  );
}
