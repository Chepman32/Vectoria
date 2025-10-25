// Generated component stub - Component 3
import React from 'react';
import {View, Text} from 'react-native';
import {useTheme} from '@/theme/ThemeProvider';

export const Component3 = () => {
  const {colors} = useTheme();
  return (
    <View style={{padding: 16, backgroundColor: colors.background.primary}}>
      <Text style={{color: colors.text.primary}}>Component 3</Text>
    </View>
  );
};
