const light = {
  bg: '#F4F6F5', surface: '#FFFFFF', surfaceAlt: '#E9EFEE', border: '#D5DEDC',
  text: '#14201F', muted: '#566866', primary: '#0E6F6E', onPrimary: '#FFFFFF',
  ok: '#2F8F5B', warn: '#B87F00', danger: '#C8402D', info: '#3A6FB0',
};
export type Colors = typeof light;
const dark: Colors = {
  bg: '#0D1514', surface: '#152120', surfaceAlt: '#1D2D2C', border: '#27413F',
  text: '#E8F0EE', muted: '#93A9A6', primary: '#3FB8B5', onPrimary: '#06201F',
  ok: '#4CC081', warn: '#E5B13A', danger: '#EF6F5C', info: '#6FA3E0',
};
export const palette = { light, dark };
export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };
export const radius = { sm: 6, md: 10, lg: 16 };
