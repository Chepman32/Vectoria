import React, {createContext, useContext, ReactNode} from 'react';
import {colors, spacing, typography, shadows, borderRadius, animation, hitSlop} from './tokens';

interface Theme {
  colors: typeof colors;
  spacing: typeof spacing;
  typography: typeof typography;
  shadows: typeof shadows;
  borderRadius: typeof borderRadius;
  animation: typeof animation;
  hitSlop: typeof hitSlop;
}

const theme: Theme = {
  colors,
  spacing,
  typography,
  shadows,
  borderRadius,
  animation,
  hitSlop,
};

const ThemeContext = createContext<Theme>(theme);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({children}) => {
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
