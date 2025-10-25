import {create} from 'zustand';
import {Asset, AssetType, UUID} from '@/types';
import {v4 as uuidv4} from 'uuid';

interface AssetState {
  assets: Asset[];

  // Actions
  addAsset: (asset: Omit<Asset, 'id' | 'createdAt'>) => UUID;
  deleteAsset: (id: UUID) => void;
  updateAsset: (id: UUID, updates: Partial<Asset>) => void;
  getAssetsByType: (type: AssetType) => Asset[];
  searchAssets: (query: string) => Asset[];
}

export const useAssetStore = create<AssetState>((set, get) => ({
  assets: [],

  addAsset: (asset: Omit<Asset, 'id' | 'createdAt'>) => {
    const id = uuidv4();
    const newAsset: Asset = {
      ...asset,
      id,
      createdAt: new Date().toISOString(),
    };

    set((state) => ({
      assets: [...state.assets, newAsset],
    }));

    return id;
  },

  deleteAsset: (id: UUID) => {
    set((state) => ({
      assets: state.assets.filter((asset) => asset.id !== id),
    }));
  },

  updateAsset: (id: UUID, updates: Partial<Asset>) => {
    set((state) => ({
      assets: state.assets.map((asset) =>
        asset.id === id ? {...asset, ...updates} : asset
      ),
    }));
  },

  getAssetsByType: (type: AssetType) => {
    return get().assets.filter((asset) => asset.type === type);
  },

  searchAssets: (query: string) => {
    const lowerQuery = query.toLowerCase();
    return get().assets.filter(
      (asset) =>
        asset.name.toLowerCase().includes(lowerQuery) ||
        asset.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
    );
  },
}));
