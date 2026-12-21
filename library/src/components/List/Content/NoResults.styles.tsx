import { styled } from '@mui/material';
import NoResults from './NoResults';

export const StyledNoResults = styled(NoResults)(() => {
  return {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 'var(--spacing-sm)',
    padding: 'var(--spacing-xl) 0',
    color: 'var(--color-text)',

    '& p': {
      margin: 0,
    },
    '& button.link': {
      padding: 0,
      border: 0,
      background: 'none',
      font: 'inherit',
    },
  };
});
