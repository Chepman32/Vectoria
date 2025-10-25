import {launchImageLibrary} from 'react-native-image-picker';
import DocumentPicker from 'react-native-document-picker';
import RNFS from 'react-native-fs';
import {v4 as uuidv4} from 'uuid';
import {Asset, AssetType} from '@/types';
import {useAssetStore} from '@/stores/assetStore';

export class AssetImporter {
  async importImage(): Promise<Asset | null> {
    try {
      const result = await launchImageLibrary({
        mediaType: 'photo',
        quality: 1,
        includeBase64: false,
      });

      if (result.didCancel || !result.assets || result.assets.length === 0) {
        return null;
      }

      const image = result.assets[0];
      if (!image.uri) return null;

      // Copy to app directory
      const id = uuidv4();
      const fileName = image.fileName || `image_${id}.jpg`;
      const destPath = `${RNFS.DocumentDirectoryPath}/assets/${fileName}`;

      // Ensure assets directory exists
      await RNFS.mkdir(`${RNFS.DocumentDirectoryPath}/assets`);

      // Copy file
      await RNFS.copyFile(image.uri, destPath);

      const asset: Omit<Asset, 'id' | 'createdAt'> = {
        type: AssetType.Image,
        name: fileName,
        uri: destPath,
        tags: [],
      };

      const assetId = useAssetStore.getState().addAsset(asset);

      return {
        ...asset,
        id: assetId,
        createdAt: new Date().toISOString(),
      };
    } catch (error) {
      console.error('Failed to import image:', error);
      return null;
    }
  }

  async importSVG(): Promise<Asset | null> {
    try {
      const result = await DocumentPicker.pick({
        type: [DocumentPicker.types.allFiles],
        copyTo: 'documentDirectory',
      });

      if (!result || result.length === 0) return null;

      const file = result[0];
      if (!file.fileCopyUri) return null;

      // Validate SVG
      const content = await RNFS.readFile(file.fileCopyUri, 'utf8');
      if (!content.includes('<svg')) {
        throw new Error('Not a valid SVG file');
      }

      const id = uuidv4();
      const fileName = file.name || `svg_${id}.svg`;
      const destPath = `${RNFS.DocumentDirectoryPath}/assets/${fileName}`;

      // Ensure assets directory exists
      await RNFS.mkdir(`${RNFS.DocumentDirectoryPath}/assets`);

      // Copy file
      await RNFS.copyFile(file.fileCopyUri, destPath);

      const asset: Omit<Asset, 'id' | 'createdAt'> = {
        type: AssetType.SVG,
        name: fileName,
        uri: destPath,
        tags: ['imported'],
      };

      const assetId = useAssetStore.getState().addAsset(asset);

      return {
        ...asset,
        id: assetId,
        createdAt: new Date().toISOString(),
      };
    } catch (error) {
      console.error('Failed to import SVG:', error);
      return null;
    }
  }

  async deleteAsset(assetId: string, assetUri: string) {
    try {
      // Delete file from filesystem
      await RNFS.unlink(assetUri);

      // Remove from store
      useAssetStore.getState().deleteAsset(assetId);
    } catch (error) {
      console.error('Failed to delete asset:', error);
    }
  }

  async getAssetSize(uri: string): Promise<number> {
    try {
      const stat = await RNFS.stat(uri);
      return stat.size;
    } catch (error) {
      console.error('Failed to get asset size:', error);
      return 0;
    }
  }

  async getTotalAssetsSize(): Promise<number> {
    try {
      const assetsDir = `${RNFS.DocumentDirectoryPath}/assets`;
      const files = await RNFS.readDir(assetsDir);

      let totalSize = 0;
      for (const file of files) {
        totalSize += file.size;
      }

      return totalSize;
    } catch (error) {
      console.error('Failed to get total assets size:', error);
      return 0;
    }
  }

  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 B';

    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
  }
}

export const assetImporter = new AssetImporter();
