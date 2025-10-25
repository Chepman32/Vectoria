import {create} from 'zustand';
import {Tool, Layer, UUID} from '@/types';

interface CanvasState {
  // Canvas state
  zoom: number;
  panX: number;
  panY: number;
  showGrid: boolean;
  snapToGrid: boolean;
  gridSize: number;

  // Tool state
  activeTool: Tool;
  selectedLayerIds: UUID[];

  // Actions
  setZoom: (zoom: number) => void;
  setPan: (x: number, y: number) => void;
  setShowGrid: (show: boolean) => void;
  setSnapToGrid: (snap: boolean) => void;
  setGridSize: (size: number) => void;
  setActiveTool: (tool: Tool) => void;
  setSelectedLayers: (ids: UUID[]) => void;
  addSelectedLayer: (id: UUID) => void;
  removeSelectedLayer: (id: UUID) => void;
  clearSelection: () => void;
  resetCanvas: () => void;
}

export const useCanvasStore = create<CanvasState>((set) => ({
  // Initial canvas state
  zoom: 1.0,
  panX: 0,
  panY: 0,
  showGrid: true,
  snapToGrid: false,
  gridSize: 20,

  // Initial tool state
  activeTool: Tool.Select,
  selectedLayerIds: [],

  // Actions
  setZoom: (zoom: number) => set({zoom: Math.max(0.1, Math.min(10, zoom))}),

  setPan: (x: number, y: number) => set({panX: x, panY: y}),

  setShowGrid: (show: boolean) => set({showGrid: show}),

  setSnapToGrid: (snap: boolean) => set({snapToGrid: snap}),

  setGridSize: (size: number) => set({gridSize: size}),

  setActiveTool: (tool: Tool) => set({activeTool: tool}),

  setSelectedLayers: (ids: UUID[]) => set({selectedLayerIds: ids}),

  addSelectedLayer: (id: UUID) =>
    set((state) => ({
      selectedLayerIds: [...state.selectedLayerIds, id],
    })),

  removeSelectedLayer: (id: UUID) =>
    set((state) => ({
      selectedLayerIds: state.selectedLayerIds.filter((layerId) => layerId !== id),
    })),

  clearSelection: () => set({selectedLayerIds: []}),

  resetCanvas: () =>
    set({
      zoom: 1.0,
      panX: 0,
      panY: 0,
      selectedLayerIds: [],
    }),
}));
