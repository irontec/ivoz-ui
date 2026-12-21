import { styled } from '@mui/material';
import Empty from './Empty';

export const StyledEmpty = styled(Empty)(() => {
  return {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    gap: 'var(--spacing-lg)',
    paddingBottom: 'min(100px, 12vh)',
    '& h3': {
      fontFamily: 'var(--font-title)',
      fontWeight: 600,
      fontSize: '24px',
      margin: 0,
    },
    '& p': {
      textAlign: 'center',
      maxWidth: '600px',
      margin: 0,
    },

    '& img': {
      maxWidth: '100%',
    },

    '& .empty-actions': {
      display: 'flex',
      flexDirection: 'row',
      '& a': {
        marginLeft: '8px',
      },
    },
  };
});
