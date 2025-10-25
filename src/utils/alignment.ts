import {Layer, Transform} from '@/types';
import {VectorEngine} from '@/engine/VectorEngine';

export class AlignmentUtils {
  /**
   * Get bounds of a layer
   */
  static getLayerBounds(layer: Layer): {
    x: number;
    y: number;
    width: number;
    height: number;
  } {
    // This would normally use the actual rendered bounds
    // For now, use transform position as placeholder
    return {
      x: layer.transform.x,
      y: layer.transform.y,
      width: 100 * layer.transform.scaleX,
      height: 100 * layer.transform.scaleY,
    };
  }

  /**
   * Align layers to the left
   */
  static alignLeft(layers: Layer[]): Array<{id: string; transform: Partial<Transform>}> {
    if (layers.length < 2) return [];

    const bounds = layers.map((l) => ({layer: l, bounds: this.getLayerBounds(l)}));
    const minX = Math.min(...bounds.map((b) => b.bounds.x));

    return bounds.map((b) => ({
      id: b.layer.id,
      transform: {x: minX},
    }));
  }

  /**
   * Align layers to the center
   */
  static alignCenter(layers: Layer[]): Array<{id: string; transform: Partial<Transform>}> {
    if (layers.length < 2) return [];

    const bounds = layers.map((l) => ({layer: l, bounds: this.getLayerBounds(l)}));
    const minX = Math.min(...bounds.map((b) => b.bounds.x));
    const maxX = Math.max(...bounds.map((b) => b.bounds.x + b.bounds.width));
    const centerX = (minX + maxX) / 2;

    return bounds.map((b) => ({
      id: b.layer.id,
      transform: {x: centerX - b.bounds.width / 2},
    }));
  }

  /**
   * Align layers to the right
   */
  static alignRight(layers: Layer[]): Array<{id: string; transform: Partial<Transform>}> {
    if (layers.length < 2) return [];

    const bounds = layers.map((l) => ({layer: l, bounds: this.getLayerBounds(l)}));
    const maxX = Math.max(...bounds.map((b) => b.bounds.x + b.bounds.width));

    return bounds.map((b) => ({
      id: b.layer.id,
      transform: {x: maxX - b.bounds.width},
    }));
  }

  /**
   * Align layers to the top
   */
  static alignTop(layers: Layer[]): Array<{id: string; transform: Partial<Transform>}> {
    if (layers.length < 2) return [];

    const bounds = layers.map((l) => ({layer: l, bounds: this.getLayerBounds(l)}));
    const minY = Math.min(...bounds.map((b) => b.bounds.y));

    return bounds.map((b) => ({
      id: b.layer.id,
      transform: {y: minY},
    }));
  }

  /**
   * Align layers to the middle
   */
  static alignMiddle(layers: Layer[]): Array<{id: string; transform: Partial<Transform>}> {
    if (layers.length < 2) return [];

    const bounds = layers.map((l) => ({layer: l, bounds: this.getLayerBounds(l)}));
    const minY = Math.min(...bounds.map((b) => b.bounds.y));
    const maxY = Math.max(...bounds.map((b) => b.bounds.y + b.bounds.height));
    const centerY = (minY + maxY) / 2;

    return bounds.map((b) => ({
      id: b.layer.id,
      transform: {y: centerY - b.bounds.height / 2},
    }));
  }

  /**
   * Align layers to the bottom
   */
  static alignBottom(layers: Layer[]): Array<{id: string; transform: Partial<Transform>}> {
    if (layers.length < 2) return [];

    const bounds = layers.map((l) => ({layer: l, bounds: this.getLayerBounds(l)}));
    const maxY = Math.max(...bounds.map((b) => b.bounds.y + b.bounds.height));

    return bounds.map((b) => ({
      id: b.layer.id,
      transform: {y: maxY - b.bounds.height},
    }));
  }

  /**
   * Distribute layers horizontally
   */
  static distributeHorizontal(layers: Layer[]): Array<{id: string; transform: Partial<Transform>}> {
    if (layers.length < 3) return [];

    const bounds = layers
      .map((l) => ({layer: l, bounds: this.getLayerBounds(l)}))
      .sort((a, b) => a.bounds.x - b.bounds.x);

    const first = bounds[0];
    const last = bounds[bounds.length - 1];
    const totalSpace = last.bounds.x + last.bounds.width - first.bounds.x;
    const totalWidth = bounds.reduce((sum, b) => sum + b.bounds.width, 0);
    const spacing = (totalSpace - totalWidth) / (bounds.length - 1);

    let currentX = first.bounds.x;
    return bounds.map((b) => {
      const result = {
        id: b.layer.id,
        transform: {x: currentX},
      };
      currentX += b.bounds.width + spacing;
      return result;
    });
  }

  /**
   * Distribute layers vertically
   */
  static distributeVertical(layers: Layer[]): Array<{id: string; transform: Partial<Transform>}> {
    if (layers.length < 3) return [];

    const bounds = layers
      .map((l) => ({layer: l, bounds: this.getLayerBounds(l)}))
      .sort((a, b) => a.bounds.y - b.bounds.y);

    const first = bounds[0];
    const last = bounds[bounds.length - 1];
    const totalSpace = last.bounds.y + last.bounds.height - first.bounds.y;
    const totalHeight = bounds.reduce((sum, b) => sum + b.bounds.height, 0);
    const spacing = (totalSpace - totalHeight) / (bounds.length - 1);

    let currentY = first.bounds.y;
    return bounds.map((b) => {
      const result = {
        id: b.layer.id,
        transform: {y: currentY},
      };
      currentY += b.bounds.height + spacing;
      return result;
    });
  }
}
