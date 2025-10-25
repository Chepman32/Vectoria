module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    'react-native-reanimated/plugin',
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.ts', '.android.ts', '.ts', '.ios.tsx', '.android.tsx', '.tsx', '.jsx', '.js', '.json'],
        alias: {
          '@': './src',
          '@components': './src/components',
          '@screens': './src/screens',
          '@stores': './src/stores',
          '@utils': './src/utils',
          '@types': './src/types',
          '@theme': './src/theme',
          '@hooks': './src/hooks',
          '@engine': './src/engine',
        },
      },
    ],
  ],
};
