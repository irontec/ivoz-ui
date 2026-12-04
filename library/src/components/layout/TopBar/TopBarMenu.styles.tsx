import { Menu } from '@mui/material';
import { styled } from '@mui/material';

export const StyledTopBarMenu = styled(Menu)(() => {
  return {
    '& .MuiPaper-root': {
      minWidth: '200px',
      marginTop: '8px',
      borderRadius: '8px',
    },
    '& .account-header': {
      padding: '0 16px 8px',
      marginBottom: '8px',
      borderBottom: '1px solid var(--color-border)',
      color: 'var(--color-title)',
      fontSize: '0.875rem',
      fontWeight: 'bold',
    },
    '& .MuiListItemIcon-root': {
      minWidth: '32px',
    },
    '& .MuiListItemText-primary': {
      fontSize: '0.875rem',
    },
    '& .language-option': {
      fontSize: '0.875rem',
    },
    '& .language-option.Mui-selected': {
      color: 'var(--color-primary)',
    },
  };
});
