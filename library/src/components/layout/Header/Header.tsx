import { Box, useMediaQuery, useTheme } from '@mui/material';
import { RouteMap } from '../../../router/routeMapParser';
import Breadcrumbs from './Breadcrumbs';

export interface headerProps {
  routeMap: RouteMap;
  className?: string;
}

export default function Header(props: headerProps): JSX.Element {
  const { routeMap, className } = props;
  const desktop = useMediaQuery(useTheme().breakpoints.up('md'));

  return (
    <Box className={className}>
      <Box className='start'>
        <Breadcrumbs desktop={desktop} routeMap={routeMap} />
      </Box>
    </Box>
  );
}
