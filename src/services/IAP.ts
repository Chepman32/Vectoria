import RNIap, {
  Product,
  Purchase,
  PurchaseError,
  requestPurchase,
  getProducts,
  getAvailablePurchases,
  finishTransaction,
} from 'react-native-iap';
import {useIAPStore} from '@/stores/iapStore';
import {IAPProduct} from '@/types';

const productIds = [
  'vectoria.pro',
  'vectoria.asset_pack_1',
  'vectoria.asset_pack_2',
  'vectoria.asset_pack_3',
];

export class IAPService {
  private initialized = false;

  async initialize() {
    try {
      await RNIap.initConnection();
      this.initialized = true;
      console.log('IAP initialized');

      // Load products
      await this.loadProducts();

      // Restore purchases
      await this.restorePurchases();

      // Set up purchase listener
      this.setupPurchaseListener();
    } catch (error) {
      console.error('Failed to initialize IAP:', error);
    }
  }

  async loadProducts() {
    try {
      const products = await getProducts({skus: productIds});
      const iapProducts: IAPProduct[] = products.map((p) => ({
        id: p.productId,
        type: this.getProductType(p.productId),
        title: p.title,
        description: p.description,
        price: p.localizedPrice,
        currency: p.currency,
      }));

      useIAPStore.getState().setProducts(iapProducts);
    } catch (error) {
      console.error('Failed to load products:', error);
    }
  }

  async restorePurchases() {
    try {
      const purchases = await getAvailablePurchases();
      const purchasedIds = purchases.map((p) => p.productId);
      useIAPStore.getState().setPurchased(purchasedIds);

      // Finish all transactions
      for (const purchase of purchases) {
        await finishTransaction({purchase});
      }
    } catch (error) {
      console.error('Failed to restore purchases:', error);
    }
  }

  setupPurchaseListener() {
    // Listen for purchase updates
    const purchaseUpdateSubscription = RNIap.purchaseUpdatedListener(
      async (purchase: Purchase) => {
        console.log('Purchase updated:', purchase);

        const receipt = purchase.transactionReceipt;
        if (receipt) {
          try {
            // Verify purchase (in production, verify with backend)
            await this.verifyPurchase(purchase);

            // Add to purchased list
            useIAPStore.getState().addPurchase(purchase.productId);

            // Finish transaction
            await finishTransaction({purchase});
          } catch (error) {
            console.error('Purchase verification failed:', error);
          }
        }
      }
    );

    const purchaseErrorSubscription = RNIap.purchaseErrorListener(
      (error: PurchaseError) => {
        console.error('Purchase error:', error);
      }
    );

    return () => {
      purchaseUpdateSubscription.remove();
      purchaseErrorSubscription.remove();
    };
  }

  async purchase(productId: string) {
    try {
      await requestPurchase({sku: productId});
    } catch (error) {
      console.error('Purchase failed:', error);
      throw error;
    }
  }

  private async verifyPurchase(purchase: Purchase): Promise<boolean> {
    // In production, send receipt to backend for verification
    // For now, just return true
    return true;
  }

  private getProductType(productId: string): 'consumable' | 'non-consumable' | 'subscription' {
    if (productId.includes('pro')) {
      return 'non-consumable';
    } else if (productId.includes('asset_pack')) {
      return 'non-consumable';
    }
    return 'consumable';
  }

  async disconnect() {
    try {
      await RNIap.endConnection();
      this.initialized = false;
    } catch (error) {
      console.error('Failed to disconnect IAP:', error);
    }
  }
}

export const iapService = new IAPService();
