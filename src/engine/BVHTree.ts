import {SkPath, Skia} from '@shopify/react-native-skia';
import {Point} from '@/types';

interface BVHNode {
  bounds: {x: number; y: number; width: number; height: number};
  left?: BVHNode;
  right?: BVHNode;
  layerId?: string;
  path?: SkPath;
}

export class BVHTree {
  private root: BVHNode | null = null;
  private maxLeafSize = 4;

  constructor() {}

  build(layers: Array<{id: string; path: SkPath}>) {
    if (layers.length === 0) {
      this.root = null;
      return;
    }

    const nodes = layers.map((layer) => {
      const bounds = layer.path.getBounds();
      return {
        bounds: {
          x: bounds.x,
          y: bounds.y,
          width: bounds.width,
          height: bounds.height,
        },
        layerId: layer.id,
        path: layer.path,
      };
    });

    this.root = this.buildRecursive(nodes);
  }

  private buildRecursive(nodes: BVHNode[]): BVHNode | null {
    if (nodes.length === 0) return null;

    if (nodes.length <= this.maxLeafSize) {
      // Leaf node
      const bounds = this.computeBounds(nodes);
      if (nodes.length === 1) {
        return nodes[0];
      }
      return {
        bounds,
        left: nodes[0],
        right: nodes.length > 1 ? this.buildRecursive(nodes.slice(1)) : undefined,
      };
    }

    // Split along longest axis
    const bounds = this.computeBounds(nodes);
    const isXAxis = bounds.width > bounds.height;

    nodes.sort((a, b) => {
      const aCenter = isXAxis ? a.bounds.x + a.bounds.width / 2 : a.bounds.y + a.bounds.height / 2;
      const bCenter = isXAxis ? b.bounds.x + b.bounds.width / 2 : b.bounds.y + b.bounds.height / 2;
      return aCenter - bCenter;
    });

    const mid = Math.floor(nodes.length / 2);
    const leftNodes = nodes.slice(0, mid);
    const rightNodes = nodes.slice(mid);

    return {
      bounds,
      left: this.buildRecursive(leftNodes),
      right: this.buildRecursive(rightNodes),
    };
  }

  private computeBounds(nodes: BVHNode[]): {x: number; y: number; width: number; height: number} {
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    for (const node of nodes) {
      minX = Math.min(minX, node.bounds.x);
      minY = Math.min(minY, node.bounds.y);
      maxX = Math.max(maxX, node.bounds.x + node.bounds.width);
      maxY = Math.max(maxY, node.bounds.y + node.bounds.height);
    }

    return {
      x: minX,
      y: minY,
      width: maxX - minX,
      height: maxY - minY,
    };
  }

  query(point: Point): string[] {
    if (!this.root) return [];

    const results: string[] = [];
    this.queryRecursive(this.root, point, results);
    return results;
  }

  private queryRecursive(node: BVHNode, point: Point, results: string[]) {
    if (!this.intersectsBounds(point, node.bounds)) {
      return;
    }

    if (node.layerId && node.path) {
      // Leaf node - perform actual hit test
      if (node.path.contains(point.x, point.y)) {
        results.push(node.layerId);
      }
    }

    if (node.left) {
      this.queryRecursive(node.left, point, results);
    }

    if (node.right) {
      this.queryRecursive(node.right, point, results);
    }
  }

  private intersectsBounds(
    point: Point,
    bounds: {x: number; y: number; width: number; height: number}
  ): boolean {
    return (
      point.x >= bounds.x &&
      point.x <= bounds.x + bounds.width &&
      point.y >= bounds.y &&
      point.y <= bounds.y + bounds.height
    );
  }

  queryRegion(region: {x: number; y: number; width: number; height: number}): string[] {
    if (!this.root) return [];

    const results: string[] = [];
    this.queryRegionRecursive(this.root, region, results);
    return results;
  }

  private queryRegionRecursive(
    node: BVHNode,
    region: {x: number; y: number; width: number; height: number},
    results: string[]
  ) {
    if (!this.intersectsRegion(region, node.bounds)) {
      return;
    }

    if (node.layerId) {
      results.push(node.layerId);
    }

    if (node.left) {
      this.queryRegionRecursive(node.left, region, results);
    }

    if (node.right) {
      this.queryRegionRecursive(node.right, region, results);
    }
  }

  private intersectsRegion(
    region1: {x: number; y: number; width: number; height: number},
    region2: {x: number; y: number; width: number; height: number}
  ): boolean {
    return !(
      region1.x + region1.width < region2.x ||
      region2.x + region2.width < region1.x ||
      region1.y + region1.height < region2.y ||
      region2.y + region2.height < region1.y
    );
  }
}
