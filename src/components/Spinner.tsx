import React from 'react';
import {ActivityIndicator, View, StyleSheet} from 'react-native';
import {useTheme} from '@/theme/ThemeProvider';

interface SpinnerProps {
  size?: 'small' | 'large';
  color?: string;
}

export const Spinner: React.FC<SpinnerProps> = ({size = 'small', color}) => {
  const {colors} = useTheme();

  return (
    <View style={styles.container}>
      <ActivityIndicator size={size} color={color || colors.primary[600]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
