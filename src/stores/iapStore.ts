import {create} from 'zustand';
import {IAPProduct} from '@/types';

interface IAPState {
  products: IAPProduct[];
  purchasedProductIds: string[];
  isProUser: boolean;

  // Actions
  setProducts: (products: IAPProduct[]) => void;
  setPurchased: (productIds: string[]) => void;
  addPurchase: (productId: string) => void;
  setProUser: (isPro: boolean) => void;
  hasProduct: (productId: string) => boolean;
}

export const useIAPStore = create<IAPState>((set, get) => ({
  products: [],
  purchasedProductIds: [],
  isProUser: false,

  setProducts: (products: IAPProduct[]) => set({products}),

  setPurchased: (productIds: string[]) => {
    const isPro = productIds.includes('vectoria.pro');
    set({purchasedProductIds: productIds, isProUser: isPro});
  },

  addPurchase: (productId: string) => {
    set((state) => ({
      purchasedProductIds: [...state.purchasedProductIds, productId],
      isProUser: state.isProUser || productId === 'vectoria.pro',
    }));
  },

  setProUser: (isPro: boolean) => set({isProUser: isPro}),

  hasProduct: (productId: string) => {
    return get().purchasedProductIds.includes(productId);
  },
}));
