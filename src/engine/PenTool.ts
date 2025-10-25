import {Point, PathCommand, Layer, PathLayer, LayerType} from '@/types';
import {VectorEngine} from './VectorEngine';
import {Skia, SkPath} from '@shopify/react-native-skia';

export enum PenToolMode {
  Drawing = 'drawing',
  Editing = 'editing',
}

export interface BezierPoint {
  point: Point;
  handleIn?: Point;
  handleOut?: Point;
  selected: boolean;
}

export class PenTool {
  private mode: PenToolMode = PenToolMode.Drawing;
  private currentPath: BezierPoint[] = [];
  private selectedPointIndex: number = -1;
  private isDraggingHandle: boolean = false;
  private dragHandleType: 'in' | 'out' | null = null;

  constructor() {}

  setMode(mode: PenToolMode) {
    this.mode = mode;
  }

  getMode(): PenToolMode {
    return this.mode;
  }

  getCurrentPath(): BezierPoint[] {
    return this.currentPath;
  }

  addPoint(point: Point, handleOut?: Point) {
    const bezierPoint: BezierPoint = {
      point,
      handleOut,
      selected: false,
    };

    // Auto-calculate smooth handle if previous point exists
    if (this.currentPath.length > 0 && !handleOut) {
      const prevPoint = this.currentPath[this.currentPath.length - 1];
      const dx = point.x - prevPoint.point.x;
      const dy = point.y - prevPoint.point.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const handleLength = distance * 0.35; // 35% of distance for smooth curve

      bezierPoint.handleOut = {
        x: point.x + (dx / distance) * handleLength,
        y: point.y + (dy / distance) * handleLength,
      };

      // Update previous point's handleOut
      prevPoint.handleOut = {
        x: prevPoint.point.x + (dx / distance) * handleLength,
        y: prevPoint.point.y + (dy / distance) * handleLength,
      };
    }

    this.currentPath.push(bezierPoint);
  }

  selectPoint(index: number) {
    this.currentPath.forEach((p, i) => {
      p.selected = i === index;
    });
    this.selectedPointIndex = index;
  }

  movePoint(index: number, newPosition: Point) {
    if (index >= 0 && index < this.currentPath.length) {
      const point = this.currentPath[index];
      const dx = newPosition.x - point.point.x;
      const dy = newPosition.y - point.point.y;

      point.point = newPosition;

      // Move handles with the point
      if (point.handleIn) {
        point.handleIn = {
          x: point.handleIn.x + dx,
          y: point.handleIn.y + dy,
        };
      }
      if (point.handleOut) {
        point.handleOut = {
          x: point.handleOut.x + dx,
          y: point.handleOut.y + dy,
        };
      }
    }
  }

  moveHandle(pointIndex: number, handleType: 'in' | 'out', newPosition: Point) {
    if (pointIndex >= 0 && pointIndex < this.currentPath.length) {
      const point = this.currentPath[pointIndex];

      if (handleType === 'in') {
        point.handleIn = newPosition;
        // Mirror handle out for smooth curves
        if (point.handleOut) {
          const dx = point.point.x - newPosition.x;
          const dy = point.point.y - newPosition.y;
          point.handleOut = {
            x: point.point.x + dx,
            y: point.point.y + dy,
          };
        }
      } else {
        point.handleOut = newPosition;
        // Mirror handle in for smooth curves
        if (point.handleIn) {
          const dx = point.point.x - newPosition.x;
          const dy = point.point.y - newPosition.y;
          point.handleIn = {
            x: point.point.x + dx,
            y: point.point.y + dy,
          };
        }
      }
    }
  }

  deletePoint(index: number) {
    if (index >= 0 && index < this.currentPath.length) {
      this.currentPath.splice(index, 1);
      if (this.selectedPointIndex === index) {
        this.selectedPointIndex = -1;
      }
    }
  }

  closePath() {
    if (this.currentPath.length > 2) {
      const firstPoint = this.currentPath[0];
      const lastPoint = this.currentPath[this.currentPath.length - 1];

      // Create smooth closing curve
      const dx = firstPoint.point.x - lastPoint.point.x;
      const dy = firstPoint.point.y - lastPoint.point.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const handleLength = distance * 0.35;

      lastPoint.handleOut = {
        x: lastPoint.point.x + (dx / distance) * handleLength,
        y: lastPoint.point.y + (dy / distance) * handleLength,
      };

      firstPoint.handleIn = {
        x: firstPoint.point.x - (dx / distance) * handleLength,
        y: firstPoint.point.y - (dy / distance) * handleLength,
      };
    }
  }

  convertToPathCommands(): PathCommand[] {
    if (this.currentPath.length === 0) return [];

    const commands: PathCommand[] = [];
    const firstPoint = this.currentPath[0];

    commands.push({
      type: 'M',
      x: firstPoint.point.x,
      y: firstPoint.point.y,
    });

    for (let i = 1; i < this.currentPath.length; i++) {
      const prevPoint = this.currentPath[i - 1];
      const currentPoint = this.currentPath[i];

      if (prevPoint.handleOut && currentPoint.handleIn) {
        // Cubic Bezier curve
        commands.push({
          type: 'C',
          x1: prevPoint.handleOut.x,
          y1: prevPoint.handleOut.y,
          x2: currentPoint.handleIn.x,
          y2: currentPoint.handleIn.y,
          x: currentPoint.point.x,
          y: currentPoint.point.y,
        });
      } else if (prevPoint.handleOut || currentPoint.handleIn) {
        // Quadratic Bezier curve
        const controlPoint = prevPoint.handleOut || currentPoint.handleIn!;
        commands.push({
          type: 'Q',
          x1: controlPoint.x,
          y1: controlPoint.y,
          x: currentPoint.point.x,
          y: currentPoint.point.y,
        });
      } else {
        // Straight line
        commands.push({
          type: 'L',
          x: currentPoint.point.x,
          y: currentPoint.point.y,
        });
      }
    }

    return commands;
  }

  convertToSkiaPath(): SkPath {
    const commands = this.convertToPathCommands();
    return VectorEngine.commandsToSkiaPath(commands);
  }

  createLayer(layerId: string, layerName: string): PathLayer {
    const commands = this.convertToPathCommands();

    return {
      id: layerId,
      type: LayerType.Path,
      name: layerName,
      visible: true,
      locked: false,
      opacity: 1,
      transform: {
        x: 0,
        y: 0,
        rotation: 0,
        scaleX: 1,
        scaleY: 1,
      },
      blendMode: 'normal' as any,
      order: 0,
      path: {
        commands,
      },
    };
  }

  clear() {
    this.currentPath = [];
    this.selectedPointIndex = -1;
  }

  // Hit testing for selecting points and handles
  hitTestPoint(position: Point, threshold: number = 10): number {
    for (let i = 0; i < this.currentPath.length; i++) {
      const point = this.currentPath[i].point;
      const distance = Math.sqrt(
        Math.pow(position.x - point.x, 2) + Math.pow(position.y - point.y, 2)
      );
      if (distance <= threshold) {
        return i;
      }
    }
    return -1;
  }

  hitTestHandle(
    position: Point,
    threshold: number = 10
  ): {pointIndex: number; handleType: 'in' | 'out'} | null {
    for (let i = 0; i < this.currentPath.length; i++) {
      const point = this.currentPath[i];

      if (point.handleIn) {
        const distance = Math.sqrt(
          Math.pow(position.x - point.handleIn.x, 2) +
            Math.pow(position.y - point.handleIn.y, 2)
        );
        if (distance <= threshold) {
          return {pointIndex: i, handleType: 'in'};
        }
      }

      if (point.handleOut) {
        const distance = Math.sqrt(
          Math.pow(position.x - point.handleOut.x, 2) +
            Math.pow(position.y - point.handleOut.y, 2)
        );
        if (distance <= threshold) {
          return {pointIndex: i, handleType: 'out'};
        }
      }
    }
    return null;
  }
}
