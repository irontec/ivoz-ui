import { ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useStoreActions } from 'store';
import isCurrentPath from './isCurrentPath';
import setTitleFromText from './setTitleFromText';
import { BaseSyntheticEvent, MouseEvent } from 'react';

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
      onMouseEnter={(event: MouseEvent<HTMLElement>) =>
        setTitleFromText(event.currentTarget, collapsed)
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
      <ListItemIcon>{icon}</ListItemIcon>
      <ListItemText primary={text} />
    </ListItemButton>
  );
}
