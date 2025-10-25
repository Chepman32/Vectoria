import {create} from 'zustand';

export interface HistoryAction {
  type: string;
  data: any;
  timestamp: number;
}

interface HistoryState {
  past: HistoryAction[];
  future: HistoryAction[];
  maxHistory: number;

  // Actions
  pushAction: (action: HistoryAction) => void;
  undo: () => HistoryAction | null;
  redo: () => HistoryAction | null;
  canUndo: () => boolean;
  canRedo: () => boolean;
  clear: () => void;
}

export const useHistoryStore = create<HistoryState>((set, get) => ({
  past: [],
  future: [],
  maxHistory: 100,

  pushAction: (action: HistoryAction) => {
    set((state) => {
      const newPast = [...state.past, action];
      // Limit history size
      if (newPast.length > state.maxHistory) {
        newPast.shift();
      }
      return {
        past: newPast,
        future: [], // Clear future when new action is pushed
      };
    });
  },

  undo: () => {
    const {past} = get();
    if (past.length === 0) return null;

    const action = past[past.length - 1];
    set((state) => ({
      past: state.past.slice(0, -1),
      future: [action, ...state.future],
    }));

    return action;
  },

  redo: () => {
    const {future} = get();
    if (future.length === 0) return null;

    const action = future[0];
    set((state) => ({
      past: [...state.past, action],
      future: state.future.slice(1),
    }));

    return action;
  },

  canUndo: () => get().past.length > 0,

  canRedo: () => get().future.length > 0,

  clear: () => set({past: [], future: []}),
}));

// History manager for handling undo/redo operations
export class HistoryManager {
  private store = useHistoryStore.getState();

  recordAction(type: string, data: any) {
    this.store.pushAction({
      type,
      data,
      timestamp: Date.now(),
    });
  }

  undo(): HistoryAction | null {
    return this.store.undo();
  }

  redo(): HistoryAction | null {
    return this.store.redo();
  }

  canUndo(): boolean {
    return this.store.canUndo();
  }

  canRedo(): boolean {
    return this.store.canRedo();
  }

  clear() {
    this.store.clear();
  }
}

export const historyManager = new HistoryManager();
