import { Action, action } from 'easy-peasy';

export type Language = {
  name: string;
  locale: string;
};

export interface ThemeState {
  name: string;
  theme: string;
  logo: string;
  productName: string;
}

interface ThemeActions {
  setName: Action<ThemeState, string>;
  setTheme: Action<ThemeState, string>;
  setLogo: Action<ThemeState, string>;
  setProductName: Action<ThemeState, string>;
}

export type ThemeStore = ThemeState & ThemeActions;

const theme: ThemeStore = {
  name: '',
  theme: '',
  logo: '',
  productName: '',

  // actions
  setName: action<ThemeState>((state, name) => {
    state.name = name;
  }),
  setTheme: action<ThemeState>((state, theme) => {
    state.theme = theme;
  }),
  setLogo: action<ThemeState>((state, logo) => {
    state.logo = logo;
  }),
  setProductName: action<ThemeState>((state, productName) => {
    state.productName = productName;
  }),
};

export default theme;
