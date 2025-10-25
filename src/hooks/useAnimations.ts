import {useSharedValue, useAnimatedStyle, withSpring, withTiming, Easing} from 'react-native-reanimated';
import {useTheme} from '@/theme/ThemeProvider';

export const usePressScaleSpring = () => {
  const {animation} = useTheme();
  const scale = useSharedValue(1);

  const onPressIn = () => {
    scale.value = withSpring(0.96, animation.spring.moderate);
  };

  const onPressOut = () => {
    scale.value = withSpring(1, animation.spring.moderate);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: scale.value}],
  }));

  return {onPressIn, onPressOut, animatedStyle};
};

export const useFocusTransition = () => {
  const {animation} = useTheme();
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(20);

  const show = () => {
    opacity.value = withTiming(1, {
      duration: animation.duration.normal,
      easing: Easing.out(Easing.cubic),
    });
    translateY.value = withTiming(0, {
      duration: animation.duration.normal,
      easing: Easing.out(Easing.cubic),
    });
  };

  const hide = () => {
    opacity.value = withTiming(0, {
      duration: animation.duration.fast,
      easing: Easing.in(Easing.cubic),
    });
    translateY.value = withTiming(20, {
      duration: animation.duration.fast,
      easing: Easing.in(Easing.cubic),
    });
  };

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{translateY: translateY.value}],
  }));

  return {show, hide, animatedStyle};
};

export const useDismissSwipe = () => {
  const {animation} = useTheme();
  const translateX = useSharedValue(0);
  const opacity = useSharedValue(1);

  const dismiss = (direction: 'left' | 'right') => {
    const targetX = direction === 'left' ? -500 : 500;
    translateX.value = withTiming(targetX, {
      duration: animation.duration.normal,
      easing: Easing.in(Easing.cubic),
    });
    opacity.value = withTiming(0, {
      duration: animation.duration.normal,
    });
  };

  const reset = () => {
    translateX.value = withSpring(0, animation.spring.moderate);
    opacity.value = withTiming(1, {
      duration: animation.duration.fast,
    });
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{translateX: translateX.value}],
    opacity: opacity.value,
  }));

  return {dismiss, reset, animatedStyle};
};

export const useRevealFling = () => {
  const {animation} = useTheme();
  const height = useSharedValue(0);
  const opacity = useSharedValue(0);

  const reveal = (targetHeight: number) => {
    height.value = withSpring(targetHeight, animation.spring.gentle);
    opacity.value = withTiming(1, {
      duration: animation.duration.normal,
    });
  };

  const conceal = () => {
    height.value = withSpring(0, animation.spring.moderate);
    opacity.value = withTiming(0, {
      duration: animation.duration.fast,
    });
  };

  const animatedStyle = useAnimatedStyle(() => ({
    height: height.value,
    opacity: opacity.value,
  }));

  return {reveal, conceal, animatedStyle};
};

export const useElevationSpring = () => {
  const {animation} = useTheme();
  const elevation = useSharedValue(0);
  const translateY = useSharedValue(0);

  const elevate = () => {
    elevation.value = withSpring(8, animation.spring.snappy);
    translateY.value = withSpring(-8, animation.spring.snappy);
  };

  const ground = () => {
    elevation.value = withSpring(0, animation.spring.moderate);
    translateY.value = withSpring(0, animation.spring.moderate);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{translateY: translateY.value}],
    elevation: elevation.value,
    shadowOpacity: 0.1 + (elevation.value / 80),
  }));

  return {elevate, ground, animatedStyle};
};
