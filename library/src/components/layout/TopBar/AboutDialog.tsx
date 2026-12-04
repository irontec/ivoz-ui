import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { Box, Dialog, DialogActions, DialogContent } from '@mui/material';
import { useStoreState } from 'store';
import _ from '../../../services/translations/translate';
import { SolidButton } from '../../shared/Button/Button.styles';
import Logo from '../Menu/Logo';

interface AboutDialogProps {
  open: boolean;
  onClose: () => void;
}

export default function AboutDialog(props: AboutDialogProps): JSX.Element {
  const { open, onClose } = props;

  const logo = useStoreState((state) => state.theme.logo);
  const version = useStoreState((state) => state.aboutInfo.version);
  const lastUpdated = useStoreState((state) => state.aboutInfo.lastUpdated);
  const commit = useStoreState((state) => state.aboutInfo.commit);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby='dialog-about'
      aria-describedby='dialog-about'
    >
      <CloseRoundedIcon className='close-icon' onClick={onClose} />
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
        <SolidButton onClick={onClose} sx={{ width: '100%' }}>
          {_('ACCEPT')}
        </SolidButton>
      </DialogActions>
    </Dialog>
  );
}
