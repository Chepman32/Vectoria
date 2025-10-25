import React from 'react';
import {View, ViewStyle} from 'react-native';
import {useTheme} from '@/theme/ThemeProvider';

interface DividerProps {
  style?: ViewStyle;
  orientation?: 'horizontal' | 'vertical';
}

export const Divider: React.FC<DividerProps> = ({
  style,
  orientation = 'horizontal',
}) => {
  const {colors} = useTheme();

  return (
    <View
      style={[
        {
          backgroundColor: colors.border.light,
          ...(orientation === 'horizontal'
            ? {height: 1, width: '100%'}
            : {width: 1, height: '100%'}),
        },
        style,
      ]}
    />
  );
};
