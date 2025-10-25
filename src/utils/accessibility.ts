import {AccessibilityInfo, Platform} from 'react-native';

export class AccessibilityManager {
  private screenReaderEnabled = false;
  private listeners: Array<() => void> = [];

  async initialize() {
    this.screenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();

    // Listen for screen reader changes
    const subscription = AccessibilityInfo.addEventListener(
      'screenReaderChanged',
      (enabled) => {
        this.screenReaderEnabled = enabled;
        this.notifyListeners();
      }
    );

    return () => subscription.remove();
  }

  isScreenReaderEnabled(): boolean {
    return this.screenReaderEnabled;
  }

  subscribe(callback: () => void) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter((cb) => cb !== callback);
    };
  }

  private notifyListeners() {
    this.listeners.forEach((callback) => callback());
  }

  announceForAccessibility(message: string) {
    AccessibilityInfo.announceForAccessibility(message);
  }

  // Accessibility hints for common actions
  static hints = {
    button: 'Double tap to activate',
    slider: 'Swipe up or down to adjust value',
    input: 'Double tap to edit',
    switch: 'Double tap to toggle',
    picker: 'Double tap to select',
    layer: 'Double tap to select, swipe up or down to reorder',
    canvas: 'Pinch to zoom, two finger drag to pan',
  };

  // Generate accessible label for layers
  static getLayerLabel(layerName: string, layerType: string, visible: boolean, locked: boolean): string {
    let label = `${layerName}, ${layerType} layer`;

    if (!visible) {
      label += ', hidden';
    }

    if (locked) {
      label += ', locked';
    }

    return label;
  }

  // Generate accessible label for color
  static getColorLabel(color: string): string {
    // Simple color name mapping
    const colorNames: Record<string, string> = {
      '#FFFFFF': 'white',
      '#000000': 'black',
      '#FF0000': 'red',
      '#00FF00': 'green',
      '#0000FF': 'blue',
      '#FFFF00': 'yellow',
      '#FF00FF': 'magenta',
      '#00FFFF': 'cyan',
    };

    return colorNames[color.toUpperCase()] || color;
  }

  // Check if reduced motion is preferred
  async isReduceMotionEnabled(): Promise<boolean> {
    if (Platform.OS === 'ios') {
      return await AccessibilityInfo.isReduceMotionEnabled();
    }
    return false;
  }
}

export const accessibilityManager = new AccessibilityManager();

// Hook for accessibility state
export function useAccessibility() {
  const [screenReaderEnabled, setScreenReaderEnabled] = React.useState(
    accessibilityManager.isScreenReaderEnabled()
  );

  React.useEffect(() => {
    return accessibilityManager.subscribe(() => {
      setScreenReaderEnabled(accessibilityManager.isScreenReaderEnabled());
    });
  }, []);

  return {
    screenReaderEnabled,
    announceForAccessibility: accessibilityManager.announceForAccessibility,
  };
}

// Make React available for the hook
import React from 'react';
