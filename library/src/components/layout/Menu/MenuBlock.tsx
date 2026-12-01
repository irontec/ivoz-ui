import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import KeyboardArrowRightRoundedIcon from '@mui/icons-material/KeyboardArrowRightRounded';
import {
  Collapse,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import { GearIcon } from '../../../icons/GearIcon';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useStoreActions, useStoreState } from 'store';
import {
  EntityItem,
  RouteMapBlock,
  RouteMapItem,
  isActionItem,
  isEntityItem,
} from '../../../router/routeMapParser';
import MenuListItem from './MenuListItem';
import isCurrentPath from './isCurrentPath';
import setTitleFromText from './setTitleFromText';

interface menuBlockProps {
  routeMapBlock: RouteMapItem | RouteMapBlock;
  idx: string | number;
  collapsed: boolean;
}

export default function MenuBlock(props: menuBlockProps): JSX.Element {
  const { routeMapBlock, idx, collapsed } = props;

  const { pathname } = useLocation();
  const selectedIdx = useStoreState((store) => store.menu.selected);
  const open = selectedIdx === idx;
  const collapseMenu = useStoreActions((actions) => actions.menu.collapse);
  const expandMenu = useStoreActions((actions) => actions.menu.expand);

  const { label, children, icon: CustomIcon } = routeMapBlock as RouteMapBlock;
  const selectedChild = (children || []).find(
    (item: RouteMapItem) =>
      isEntityItem(item) && !!item.route && isCurrentPath(pathname, item.route)
  );

  useEffect(() => {
    if (selectedChild) {
      expandMenu(idx);
    }
  }, []);

  if (isEntityItem(routeMapBlock as RouteMapItem)) {
    const entity = (routeMapBlock as EntityItem).entity;
    return (
      <MenuListItem
        path={entity.path}
        icon={<entity.icon />}
        text={entity.title}
        collapsed={collapsed}
      />
    );
  }

  const ArrowIcon = open
    ? KeyboardArrowDownRoundedIcon
    : KeyboardArrowRightRoundedIcon;

  const handleClick = () => {
    if (open) {
      collapseMenu();
    } else {
      expandMenu(idx);
    }
  };

  return (
    <>
      <ListItemButton
        ref={(element: HTMLElement | null) =>
          setTitleFromText(element, collapsed)
        }
        className={selectedChild ? 'has-active' : undefined}
        aria-expanded={open}
        onClick={handleClick}
      >
        <ListItemIcon>
          {CustomIcon ? <CustomIcon /> : <GearIcon />}
        </ListItemIcon>
        <ListItemText primary={label} />
        {!collapsed && <ArrowIcon className='submenu-arrow' />}
      </ListItemButton>
      <Collapse in={open} timeout='auto' unmountOnExit>
        <List component='div' disablePadding>
          {children.map((item: RouteMapItem, key: number) => {
            if (isActionItem(item)) {
              return null;
            }

            const { route, entity } = item;

            if (!entity) {
              return null;
            }

            if (!route) {
              return null;
            }

            return (
              <MenuListItem
                key={key}
                path={route}
                icon={<entity.icon />}
                text={entity.title}
                collapsed={collapsed}
              />
            );
          })}
        </List>
      </Collapse>
    </>
  );
}
