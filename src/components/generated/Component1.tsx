// Generated component stub - Component 1
import React from 'react';
import {View, Text} from 'react-native';
import {useTheme} from '@/theme/ThemeProvider';

export const Component1 = () => {
  const {colors} = useTheme();
  return (
    <View style={{padding: 16, backgroundColor: colors.background.primary}}>
      <Text style={{color: colors.text.primary}}>Component 1</Text>
    </View>
  );
};
