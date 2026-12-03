import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  Box,
  ButtonBase,
  Dialog,
  DialogActions,
  DialogContent,
} from '@mui/material';
import { useState } from 'react';
import { SolidButton } from '../../shared/Button/Button.styles';
import _ from '../../../services/translations/translate';
import AccountAvatar from './AccountAvatar';
import { AccountSlots } from './AccountSlots';
import LanguageSelector from './LanguageSelector';
import useUsername from './useUsername';

export default function AccountHeader(props: AccountSlots): JSX.Element {
  const { accountBadge, accountMenuItems } = props;

  const [detailsOpen, setDetailsOpen] = useState(false);
  const username = useUsername();

  const user = (
    <>
      <AccountAvatar username={username} accountBadge={accountBadge} />
      <span className='account-name'>{username}</span>
    </>
  );

  return (
    <Box className='account-header-mobile'>
      {accountMenuItems ? (
        <ButtonBase
          className='account-toggle'
          aria-haspopup='dialog'
          onClick={() => setDetailsOpen(true)}
        >
          {user}
          <ExpandMoreIcon className='account-chevron' />
        </ButtonBase>
      ) : (
        <Box className='account-toggle'>{user}</Box>
      )}

      <LanguageSelector compact />

      {accountMenuItems && (
        <Dialog open={detailsOpen} onClose={() => setDetailsOpen(false)}>
          <DialogContent>
            <Box component='ul' className='account-extras'>
              {accountMenuItems}
            </Box>
          </DialogContent>
          <DialogActions>
            <SolidButton
              onClick={() => setDetailsOpen(false)}
              sx={{ width: '100%' }}
            >
              {_('ACCEPT')}
            </SolidButton>
          </DialogActions>
        </Dialog>
      )}
    </Box>
  );
}
