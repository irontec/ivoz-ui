import { styled } from '@mui/styles';
import AppRouteContentWrapper from './AppRouteContentWrapper';

export const StyledAppRouteContentWrapper = styled(AppRouteContentWrapper)(
  () => {
    const baseUrl = process.env.BASE_URL || '/';

    return {
      '& .app-wrapper': {
        height: '100vh',
        backgroundColor: 'var(--color-background)',
        backgroundImage: `url('${baseUrl}/assets/img/bg-noise.png')`,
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
        paddingInline: 'clamp(var(--spacing-md), 2vw, var(--spacing-xxl))',
        transition: 'var(--transition-all-1)',
        '& > header:not(:has(*:not(:empty)))': {
          display: 'none',
        },
        '& > section': {
          flexGrow: 1,
        },
      },
    };
  }
);
