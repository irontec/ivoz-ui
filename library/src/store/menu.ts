import { Action, ActionOn, action, actionOn } from 'easy-peasy';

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
  persistVariant: ActionOn<MenuStore>;
}

export type MenuStore = MenuState & MenuActions;

const VARIANT_KEY = `${process.env.BASE_URL || '/'}menuVariant`;

const loadVariant = (): MenuState['variant'] => {
  try {
    return localStorage.getItem(VARIANT_KEY) === 'collapsed'
      ? 'collapsed'
      : 'expanded';
  } catch {
    return 'expanded';
  }
};

const saveVariant = (variant: MenuState['variant']): void => {
  try {
    localStorage.setItem(VARIANT_KEY, variant);
  } catch {
    return;
  }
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
    state.variant = state.variant === 'expanded' ? 'collapsed' : 'expanded';
  }),

  toggleTabletVariant: action<MenuState>((state) => {
    state.tabletVariant =
      state.tabletVariant === 'expanded' ? 'collapsed' : 'expanded';
  }),

  collapse: action<MenuState>((state) => {
    state.selected = undefined;
  }),

  persistVariant: actionOn(
    (actions) => actions.toggleVariant,
    (state) => {
      saveVariant(state.variant);
    }
  ),

  expand: action<MenuState, number | string>((state, menuKey) => {
    state.selected = menuKey;
  }),
};

export default menu;
