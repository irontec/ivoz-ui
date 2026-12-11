import { styled } from '@mui/styles';
import AppRouteContentWrapper from './AppRouteContentWrapper';

export const StyledAppRouteContentWrapper = styled(AppRouteContentWrapper)(
  () => {
    return {
      '& .app-wrapper': {
        height: '100vh',
        backgroundColor: 'var(--color-background)',
        display: 'flex',
        flexDirection: 'column',
      },
      '& .app-body': {
        display: 'flex',
        flex: 1,
        minHeight: 0,
      },
      '& .app-content': {
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minWidth: 0,
      },
      '& main': {
        display: 'flex',
        flexDirection: 'column',
        gap: 'calc(var(--spacing-md) + 4px)',
        flex: 1,
        minHeight: 0,
        overflow: 'auto',
        padding: 'var(--spacing-md)',
        transition: 'var(--transition-all-1)',
        '& > header:not(:has(*:not(:empty)))': {
          display: 'none',
        },
        '& > section': {
          flexGrow: 1,
        },
        '& > section:has(.empty-state)': {
          display: 'flex',
          flexDirection: 'column',
        },
        '& > section > div:has(> .empty-state)': {
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
        },
      },
    };
  }
);
