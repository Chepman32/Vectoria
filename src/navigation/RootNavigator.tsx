import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {GalleryScreen} from '@/screens/GalleryScreen';
import {CanvasScreen} from '@/screens/CanvasScreen';
import {AssetsScreen} from '@/screens/AssetsScreen';
import {ExportScreen} from '@/screens/ExportScreen';
import {SettingsScreen} from '@/screens/SettingsScreen';
import type {RootStackParamList} from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Gallery"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="Gallery" component={GalleryScreen} />
      <Stack.Screen name="Canvas" component={CanvasScreen} />
      <Stack.Screen name="Assets" component={AssetsScreen} />
      <Stack.Screen name="Export" component={ExportScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
    </Stack.Navigator>
  );
};
