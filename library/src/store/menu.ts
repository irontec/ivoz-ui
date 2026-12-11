import { Action, action } from 'easy-peasy';

export interface MenuState {
  hidden: boolean; // mobile only
  variant: 'collapsed' | 'expanded';
  tabletVariant: 'collapsed' | 'expanded';
  selected: number | string | undefined;
}

interface MenuActions {
  hide: Action<MenuState>;
  toggleVisibility: Action<MenuState>;
  toggleVariant: Action<MenuState>;
  toggleTabletVariant: Action<MenuState>;
  expand: Action<MenuState, number | string>;
  collapse: Action<MenuState>;
}

export type MenuStore = MenuState & MenuActions;

const STORAGE_KEY = `${process.env.BASE_URL || '/'}menuVariant`;

const loadVariant = (): MenuState['variant'] => {
  if (localStorage.getItem(STORAGE_KEY) === 'collapsed') {
    return 'collapsed';
  }

  return 'expanded';
};

const menu: MenuStore = {
  hidden: true,
  variant: loadVariant(),
  tabletVariant: 'collapsed',
  selected: undefined,

  // actions
  hide: action<MenuState>((state) => {
    state.hidden = true;
  }),

  toggleVisibility: action<MenuState>((state) => {
    state.hidden = !state.hidden;
  }),

  toggleVariant: action<MenuState>((state) => {
    if (state.variant === 'expanded') {
      state.variant = 'collapsed';
      localStorage.setItem(STORAGE_KEY, 'collapsed');

      return;
    }

    state.variant = 'expanded';
    localStorage.setItem(STORAGE_KEY, 'expanded');
  }),

  toggleTabletVariant: action<MenuState>((state) => {
    if (state.tabletVariant === 'expanded') {
      state.tabletVariant = 'collapsed';

      return;
    }

    state.tabletVariant = 'expanded';
  }),

  collapse: action<MenuState>((state) => {
    state.selected = undefined;
  }),

  expand: action<MenuState, number | string>((state, menuKey) => {
    state.selected = menuKey;
  }),
};

export default menu;
