import React, {useEffect} from 'react';
import {View, StyleSheet, Dimensions} from 'react-native';
import {Canvas, Group, Path, useSharedValueEffect, Skia} from '@shopify/react-native-skia';
import {useSharedValue, withSpring, withSequence, withTiming, runOnJS} from 'react-native-reanimated';
import {useTheme} from '@/theme/ThemeProvider';

const {width, height} = Dimensions.get('window');

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({onComplete}) => {
  const {colors} = useTheme();
  const scale = useSharedValue(0);
  const opacity = useSharedValue(1);
  const rotation = useSharedValue(0);

  useEffect(() => {
    // Physics-based logo animation
    scale.value = withSequence(
      withSpring(1.2, {
        stiffness: 200,
        damping: 10,
      }),
      withSpring(1, {
        stiffness: 300,
        damping: 15,
      })
    );

    rotation.value = withSequence(
      withTiming(360, {duration: 800}),
      withTiming(0, {duration: 200})
    );

    // Fade out and complete
    setTimeout(() => {
      opacity.value = withTiming(0, {duration: 300}, () => {
        runOnJS(onComplete)();
      });
    }, 2000);
  }, []);

  // Create a simple vector logo path
  const logoPath = Skia.Path.Make();
  logoPath.moveTo(width / 2 - 50, height / 2 - 50);
  logoPath.lineTo(width / 2 + 50, height / 2 - 50);
  logoPath.lineTo(width / 2, height / 2 + 50);
  logoPath.close();

  return (
    <View style={[styles.container, {backgroundColor: colors.background.primary}]}>
      <Canvas style={styles.canvas}>
        <Group
          transform={[
            {translateX: width / 2},
            {translateY: height / 2},
            {scale: scale.value},
            {rotate: rotation.value * (Math.PI / 180)},
            {translateX: -width / 2},
            {translateY: -height / 2},
          ]}
          opacity={opacity.value}
        >
          <Path
            path={logoPath}
            color={colors.primary[600]}
            style="fill"
          />
        </Group>
      </Canvas>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  canvas: {
    width,
    height,
  },
});
