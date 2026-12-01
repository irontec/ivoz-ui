import { Box, IconButton } from '@mui/material';
import { ReactNode } from 'react';
import MuiAlert from '@mui/material/Alert';
import { useStoreActions, useStoreState } from 'store';
import { RouteMap } from '../../router/routeMapParser';
import { Header, Menu } from '../layout';
import Loading from '../layout/Loading/Loading';
import TopBar from '../layout/TopBar';
import { AccountSlots } from '../layout/TopBar/AccountSlots';
import { StyledCloseIcon } from '../shared/Message.styles';

export interface AppRouteContentProps extends AccountSlots {
  routeMap: RouteMap;
  loggedIn: boolean;
  children: JSX.Element;
  className?: string;
  subtitle?: ReactNode;
}

export default function AppRouteContentWrapper(
  props: AppRouteContentProps
): JSX.Element {
  const {
    loggedIn,
    routeMap,
    children,
    className,
    accountBadge,
    accountMenuItems,
    subtitle,
  } = props;

  const productName = useStoreState((state) => state.theme.productName);

  const clearFlassMsg = useStoreActions((actions) => actions.flashMsg.clear);
  const flassMsg = useStoreState((state) => state.flashMsg.msg);
  const flassMsgType = useStoreState((state) => state.flashMsg.type);

  return (
    <div className={className}>
      <Box className='app-wrapper'>
        <TopBar
          loggedIn={loggedIn}
          accountBadge={accountBadge}
          accountMenuItems={accountMenuItems}
          subtitle={subtitle ?? (productName || undefined)}
        />
        <Box className='app-body'>
          <Menu
            routeMap={routeMap}
            loggedIn={loggedIn}
            accountBadge={accountBadge}
            accountMenuItems={accountMenuItems}
          />
          <Box className='app-content'>
            <Loading />
            <Box component='main'>
              <Box component='header' className='breadcrumb'>
                {loggedIn && <Header routeMap={routeMap} />}
              </Box>
              {flassMsg && (
                <MuiAlert
                  severity={flassMsgType}
                  action={
                    <IconButton
                      aria-label='close'
                      color='inherit'
                      onClick={() => {
                        clearFlassMsg();
                      }}
                    >
                      <StyledCloseIcon />
                    </IconButton>
                  }
                >
                  {flassMsg}
                </MuiAlert>
              )}
              <Box component='section'>{children}</Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </div>
  );
}
