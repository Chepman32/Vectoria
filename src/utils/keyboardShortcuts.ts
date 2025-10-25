import {useEffect} from 'react';
import {Platform} from 'react-native';

export interface KeyboardShortcut {
  key: string;
  modifiers: Array<'cmd' | 'ctrl' | 'alt' | 'shift'>;
  action: () => void;
  description: string;
}

export class KeyboardShortcutManager {
  private shortcuts: KeyboardShortcut[] = [];
  private pressedKeys: Set<string> = new Set();

  register(shortcut: KeyboardShortcut) {
    this.shortcuts.push(shortcut);
  }

  unregister(key: string) {
    this.shortcuts = this.shortcuts.filter((s) => s.key !== key);
  }

  handleKeyDown(event: KeyboardEvent) {
    this.pressedKeys.add(event.key.toLowerCase());

    const cmdPressed = Platform.OS === 'macos' ? event.metaKey : event.ctrlKey;
    const altPressed = event.altKey;
    const shiftPressed = event.shiftKey;

    for (const shortcut of this.shortcuts) {
      const keyMatches = event.key.toLowerCase() === shortcut.key.toLowerCase();

      const modifiersMatch =
        shortcut.modifiers.every((mod) => {
          switch (mod) {
            case 'cmd':
            case 'ctrl':
              return cmdPressed;
            case 'alt':
              return altPressed;
            case 'shift':
              return shiftPressed;
            default:
              return false;
          }
        }) &&
        (cmdPressed === shortcut.modifiers.some((m) => m === 'cmd' || m === 'ctrl')) &&
        (altPressed === shortcut.modifiers.includes('alt')) &&
        (shiftPressed === shortcut.modifiers.includes('shift'));

      if (keyMatches && modifiersMatch) {
        event.preventDefault();
        shortcut.action();
        break;
      }
    }
  }

  handleKeyUp(event: KeyboardEvent) {
    this.pressedKeys.delete(event.key.toLowerCase());
  }

  clear() {
    this.shortcuts = [];
    this.pressedKeys.clear();
  }

  getShortcuts(): KeyboardShortcut[] {
    return this.shortcuts;
  }
}

export const keyboardShortcutManager = new KeyboardShortcutManager();

// Common keyboard shortcuts
export const KeyboardShortcuts = {
  // File operations
  NEW_DOCUMENT: {key: 'n', modifiers: ['cmd'], description: 'New document'},
  OPEN_DOCUMENT: {key: 'o', modifiers: ['cmd'], description: 'Open document'},
  SAVE_DOCUMENT: {key: 's', modifiers: ['cmd'], description: 'Save document'},
  EXPORT: {key: 'e', modifiers: ['cmd'], description: 'Export'},

  // Edit operations
  UNDO: {key: 'z', modifiers: ['cmd'], description: 'Undo'},
  REDO: {key: 'z', modifiers: ['cmd', 'shift'], description: 'Redo'},
  CUT: {key: 'x', modifiers: ['cmd'], description: 'Cut'},
  COPY: {key: 'c', modifiers: ['cmd'], description: 'Copy'},
  PASTE: {key: 'v', modifiers: ['cmd'], description: 'Paste'},
  DUPLICATE: {key: 'd', modifiers: ['cmd'], description: 'Duplicate'},
  DELETE: {key: 'backspace', modifiers: [], description: 'Delete'},

  // Layer operations
  GROUP: {key: 'g', modifiers: ['cmd'], description: 'Group layers'},
  UNGROUP: {key: 'g', modifiers: ['cmd', 'shift'], description: 'Ungroup layers'},
  LOCK: {key: 'l', modifiers: ['cmd'], description: 'Lock layer'},
  HIDE: {key: 'h', modifiers: ['cmd'], description: 'Hide layer'},

  // Tools
  SELECT_TOOL: {key: 'v', modifiers: [], description: 'Select tool'},
  PEN_TOOL: {key: 'p', modifiers: [], description: 'Pen tool'},
  SHAPE_TOOL: {key: 'r', modifiers: [], description: 'Shape tool'},
  TEXT_TOOL: {key: 't', modifiers: [], description: 'Text tool'},
  HAND_TOOL: {key: 'h', modifiers: [], description: 'Hand tool'},
  ZOOM_TOOL: {key: 'z', modifiers: [], description: 'Zoom tool'},

  // View
  ZOOM_IN: {key: '=', modifiers: ['cmd'], description: 'Zoom in'},
  ZOOM_OUT: {key: '-', modifiers: ['cmd'], description: 'Zoom out'},
  ZOOM_TO_FIT: {key: '0', modifiers: ['cmd'], description: 'Zoom to fit'},
  ACTUAL_SIZE: {key: '1', modifiers: ['cmd'], description: 'Actual size'},
  TOGGLE_GRID: {key: "'", modifiers: ['cmd'], description: 'Toggle grid'},
  TOGGLE_RULERS: {key: 'r', modifiers: ['cmd'], description: 'Toggle rulers'},

  // Arrange
  BRING_TO_FRONT: {key: ']', modifiers: ['cmd', 'shift'], description: 'Bring to front'},
  BRING_FORWARD: {key: ']', modifiers: ['cmd'], description: 'Bring forward'},
  SEND_BACKWARD: {key: '[', modifiers: ['cmd'], description: 'Send backward'},
  SEND_TO_BACK: {key: '[', modifiers: ['cmd', 'shift'], description: 'Send to back'},

  // Alignment
  ALIGN_LEFT: {key: 'left', modifiers: ['cmd'], description: 'Align left'},
  ALIGN_CENTER: {key: 'up', modifiers: ['cmd'], description: 'Align center'},
  ALIGN_RIGHT: {key: 'right', modifiers: ['cmd'], description: 'Align right'},
  ALIGN_TOP: {key: 'up', modifiers: ['cmd', 'shift'], description: 'Align top'},
  ALIGN_MIDDLE: {key: 'down', modifiers: ['cmd'], description: 'Align middle'},
  ALIGN_BOTTOM: {key: 'down', modifiers: ['cmd', 'shift'], description: 'Align bottom'},

  // Selection
  SELECT_ALL: {key: 'a', modifiers: ['cmd'], description: 'Select all'},
  DESELECT_ALL: {key: 'd', modifiers: ['cmd', 'shift'], description: 'Deselect all'},
} as const;

// Hook for registering keyboard shortcuts
export function useKeyboardShortcuts(shortcuts: Array<{shortcut: typeof KeyboardShortcuts[keyof typeof KeyboardShortcuts]; action: () => void}>) {
  useEffect(() => {
    if (Platform.OS === 'web') {
      const handleKeyDown = (event: KeyboardEvent) => {
        keyboardShortcutManager.handleKeyDown(event);
      };

      const handleKeyUp = (event: KeyboardEvent) => {
        keyboardShortcutManager.handleKeyUp(event);
      };

      document.addEventListener('keydown', handleKeyDown);
      document.addEventListener('keyup', handleKeyUp);

      // Register shortcuts
      shortcuts.forEach(({shortcut, action}) => {
        keyboardShortcutManager.register({
          key: shortcut.key,
          modifiers: shortcut.modifiers as any,
          action,
          description: shortcut.description,
        });
      });

      return () => {
        document.removeEventListener('keydown', handleKeyDown);
        document.removeEventListener('keyup', handleKeyUp);
        shortcuts.forEach(({shortcut}) => {
          keyboardShortcutManager.unregister(shortcut.key);
        });
      };
    }
  }, [shortcuts]);
}
