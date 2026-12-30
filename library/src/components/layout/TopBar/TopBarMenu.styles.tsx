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
      maxWidth: '240px',
      overflowWrap: 'anywhere',
      color: 'var(--color-title)',
      fontSize: '0.875rem',
      fontWeight: 'bold',
    },
    '& .MuiPaper-root .MuiList-root .MuiMenuItem-root': {
      height: '40px',
      minHeight: '40px',
      gap: '12px',
      margin: '3px 8px 0',
      padding: '0 12px 0 15px',
      borderRadius: '6px',
      color: 'var(--color-text)',
      '&:hover, &.Mui-focusVisible': {
        backgroundColor: 'var(--color-button)',
      },
      '&.Mui-selected, &.Mui-selected:hover': {
        color: 'var(--color-primary)',
        backgroundColor: 'var(--color-primary-tonal)',
        fontWeight: 600,
      },
    },
    '& .MuiMenuItem-root .MuiListItemIcon-root': {
      minWidth: 0,
      color: 'currentColor',
      '& svg': {
        fontSize: '18px',
      },
    },
    '& .MuiListItemText-primary, & .language-option': {
      fontSize: '13.5px',
      fontWeight: 500,
    },
  };
});
