import {Skia, SkPath} from '@shopify/react-native-skia';
import {Layer, PathCommand, Point, BooleanOperation} from '@/types';

export class VectorEngine {
  /**
   * Convert path commands to Skia path
   */
  static commandsToSkiaPath(commands: PathCommand[]): SkPath {
    const path = Skia.Path.Make();

    commands.forEach((cmd) => {
      switch (cmd.type) {
        case 'M':
          path.moveTo(cmd.x, cmd.y);
          break;
        case 'L':
          path.lineTo(cmd.x, cmd.y);
          break;
        case 'C':
          path.cubicTo(cmd.x1, cmd.y1, cmd.x2, cmd.y2, cmd.x, cmd.y);
          break;
        case 'Q':
          path.quadTo(cmd.x1, cmd.y1, cmd.x, cmd.y);
          break;
        case 'Z':
          path.close();
          break;
      }
    });

    return path;
  }

  /**
   * Perform boolean operation on two paths
   */
  static booleanOperation(
    path1: SkPath,
    path2: SkPath,
    operation: BooleanOperation
  ): SkPath | null {
    switch (operation) {
      case BooleanOperation.Union:
        return Skia.Path.MakeFromOp(path1, path2, 'union');
      case BooleanOperation.Subtract:
        return Skia.Path.MakeFromOp(path1, path2, 'difference');
      case BooleanOperation.Intersect:
        return Skia.Path.MakeFromOp(path1, path2, 'intersect');
      case BooleanOperation.Exclude:
        return Skia.Path.MakeFromOp(path1, path2, 'xor');
      default:
        return null;
    }
  }

  /**
   * Calculate bounding box of a path
   */
  static getBounds(path: SkPath) {
    return path.getBounds();
  }

  /**
   * Hit test - check if point is inside path
   */
  static hitTest(path: SkPath, point: Point): boolean {
    return path.contains(point.x, point.y);
  }

  /**
   * Simplify path (reduce points while maintaining shape)
   */
  static simplifyPath(path: SkPath): SkPath {
    const simplified = path.copy();
    simplified.simplify();
    return simplified;
  }

  /**
   * Transform path
   */
  static transformPath(
    path: SkPath,
    transform: {
      x?: number;
      y?: number;
      scaleX?: number;
      scaleY?: number;
      rotation?: number;
    }
  ): SkPath {
    const matrix = Skia.Matrix();

    if (transform.x !== undefined || transform.y !== undefined) {
      matrix.translate(transform.x || 0, transform.y || 0);
    }

    if (transform.rotation !== undefined) {
      matrix.rotate(transform.rotation);
    }

    if (transform.scaleX !== undefined || transform.scaleY !== undefined) {
      matrix.scale(transform.scaleX || 1, transform.scaleY || 1);
    }

    const transformed = path.copy();
    transformed.transform(matrix);
    return transformed;
  }

  /**
   * Create rectangle path
   */
  static createRectangle(x: number, y: number, width: number, height: number): SkPath {
    const path = Skia.Path.Make();
    path.addRect(Skia.XYWHRect(x, y, width, height));
    return path;
  }

  /**
   * Create circle path
   */
  static createCircle(cx: number, cy: number, radius: number): SkPath {
    const path = Skia.Path.Make();
    path.addCircle(cx, cy, radius);
    return path;
  }

  /**
   * Create ellipse path
   */
  static createEllipse(
    cx: number,
    cy: number,
    radiusX: number,
    radiusY: number
  ): SkPath {
    const path = Skia.Path.Make();
    path.addOval(Skia.XYWHRect(cx - radiusX, cy - radiusY, radiusX * 2, radiusY * 2));
    return path;
  }

  /**
   * Create polygon path
   */
  static createPolygon(center: Point, radius: number, sides: number): SkPath {
    const path = Skia.Path.Make();
    const angleStep = (2 * Math.PI) / sides;

    for (let i = 0; i < sides; i++) {
      const angle = i * angleStep - Math.PI / 2;
      const x = center.x + radius * Math.cos(angle);
      const y = center.y + radius * Math.sin(angle);

      if (i === 0) {
        path.moveTo(x, y);
      } else {
        path.lineTo(x, y);
      }
    }

    path.close();
    return path;
  }

  /**
   * Create star path
   */
  static createStar(
    center: Point,
    outerRadius: number,
    innerRadius: number,
    points: number
  ): SkPath {
    const path = Skia.Path.Make();
    const angleStep = Math.PI / points;

    for (let i = 0; i < points * 2; i++) {
      const angle = i * angleStep - Math.PI / 2;
      const radius = i % 2 === 0 ? outerRadius : innerRadius;
      const x = center.x + radius * Math.cos(angle);
      const y = center.y + radius * Math.sin(angle);

      if (i === 0) {
        path.moveTo(x, y);
      } else {
        path.lineTo(x, y);
      }
    }

    path.close();
    return path;
  }
}
