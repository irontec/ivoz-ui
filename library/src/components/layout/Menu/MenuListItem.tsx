import { ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useStoreActions } from 'store';
import { MenuListItemIcon } from './MenuListItemIcon';
import isCurrentPath from './isCurrentPath';
import setTitleFromText from './setTitleFromText';
import { BaseSyntheticEvent } from 'react';

type MenuListItemProps = {
  path: string;
  icon: React.ReactNode;
  text: React.ReactNode;
  className?: string;
  collapsed: boolean;
};

export default function MenuListItem(
  props: MenuListItemProps
): JSX.Element | null {
  const { path, icon, text, className, collapsed } = props;
  const navigate = useNavigate();
  const hideMenu = useStoreActions((actions) => actions.menu.hide);

  const { pathname } = useLocation();
  const selected = isCurrentPath(pathname, path);

  const href = `${process.env.BASE_URL}${path}`.replace('//', '/');

  return (
    <ListItemButton
      ref={(element: HTMLElement | null) =>
        setTitleFromText(element, collapsed)
      }
      component='a'
      href={href}
      className={className}
      dense={true}
      selected={selected}
      onClick={(e: BaseSyntheticEvent) => {
        e?.stopPropagation();
        e?.preventDefault();

        hideMenu();
        navigate(href, {
          state: {
            referrer: location.pathname,
          },
        });
      }}
    >
      <ListItemIcon>
        <MenuListItemIcon icon={icon} />
      </ListItemIcon>
      <ListItemText primary={text} />
    </ListItemButton>
  );
}
