import { Divider, styled } from '@mui/material';

import { HomeIcon } from '../../../icons/HomeIcon';

export const StyledDivider = styled(Divider)(() => {
  return {
    borderColor: 'var(--color-border)',
  };
});

export const StyledHomeIcon = styled(HomeIcon)(({ theme }) => {
  return {
    marginRight: theme.spacing(0.5),
    width: 25,
    height: 25,
  };
});
