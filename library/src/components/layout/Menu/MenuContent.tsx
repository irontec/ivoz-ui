import { Fragment } from 'react';
import {
  EntityItem,
  RouteMap,
  RouteMapItem,
  isActionItem,
  isEntityItem,
} from '../../../router/routeMapParser';
import { HomeIcon } from '../../../icons/HomeIcon';
import { StyledDivider } from './MenuContent.styles';
import MenuBlock from './MenuBlock';
import MenuListItem from './MenuListItem';
import { Box, List } from '@mui/material';
import Logo from './Logo';
import useMenuLayout from './useMenuLayout';

export interface MenuContentProps {
  routeMap: RouteMap;
}

export default function MenuContent(
  props: MenuContentProps
): JSX.Element | null {
  const { routeMap } = props;

  const { variant } = useMenuLayout();
  const collapsed = variant === 'collapsed';

  return (
    <List className={`sidemenu ${variant}`}>
      <Box className='link-container'>
        <MenuListItem
          path='/'
          icon={<HomeIcon />}
          text={'Dashboard'}
          collapsed={collapsed}
        />
        {routeMap.map((routeMapBlock, key: number) => {
          if (isActionItem(routeMapBlock as RouteMapItem)) {
            return null;
          }

          if (isEntityItem(routeMapBlock as RouteMapItem)) {
            const entity = (routeMapBlock as EntityItem).entity;
            const divider = (routeMapBlock as EntityItem).divider;

            return (
              <Fragment key={key}>
                {divider && <StyledDivider />}
                <MenuListItem
                  key={key}
                  path={entity.localPath || entity.path}
                  icon={<entity.icon />}
                  text={entity.title}
                  collapsed={collapsed}
                />
              </Fragment>
            );
          }

          return (
            <Fragment key={key}>
              <StyledDivider />
              <div>
                <MenuBlock
                  idx={key}
                  routeMapBlock={routeMapBlock}
                  collapsed={collapsed}
                />
              </div>
            </Fragment>
          );
        })}
      </Box>
      <Box className='logo'>
        <Logo />
      </Box>
    </List>
  );
}
