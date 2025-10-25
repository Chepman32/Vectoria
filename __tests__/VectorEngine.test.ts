import {VectorEngine} from '../src/engine/VectorEngine';
import {PathCommand, BooleanOperation} from '../src/types';

describe('VectorEngine', () => {
  describe('commandsToSkiaPath', () => {
    it('should convert move command to Skia path', () => {
      const commands: PathCommand[] = [
        {type: 'M', x: 0, y: 0},
      ];

      const path = VectorEngine.commandsToSkiaPath(commands);
      expect(path).toBeDefined();
    });

    it('should convert line commands to Skia path', () => {
      const commands: PathCommand[] = [
        {type: 'M', x: 0, y: 0},
        {type: 'L', x: 100, y: 0},
        {type: 'L', x: 100, y: 100},
        {type: 'L', x: 0, y: 100},
        {type: 'Z'},
      ];

      const path = VectorEngine.commandsToSkiaPath(commands);
      expect(path).toBeDefined();
    });

    it('should convert cubic bezier curves', () => {
      const commands: PathCommand[] = [
        {type: 'M', x: 0, y: 0},
        {type: 'C', x1: 50, y1: 0, x2: 50, y2: 100, x: 100, y: 100},
      ];

      const path = VectorEngine.commandsToSkiaPath(commands);
      expect(path).toBeDefined();
    });
  });

  describe('createRectangle', () => {
    it('should create rectangle path', () => {
      const path = VectorEngine.createRectangle(0, 0, 100, 100);
      expect(path).toBeDefined();

      const bounds = path.getBounds();
      expect(bounds.x).toBe(0);
      expect(bounds.y).toBe(0);
      expect(bounds.width).toBe(100);
      expect(bounds.height).toBe(100);
    });
  });

  describe('createCircle', () => {
    it('should create circle path', () => {
      const path = VectorEngine.createCircle(50, 50, 25);
      expect(path).toBeDefined();

      const bounds = path.getBounds();
      expect(bounds.width).toBeCloseTo(50, 1);
      expect(bounds.height).toBeCloseTo(50, 1);
    });
  });

  describe('createPolygon', () => {
    it('should create triangle', () => {
      const path = VectorEngine.createPolygon({x: 50, y: 50}, 40, 3);
      expect(path).toBeDefined();
    });

    it('should create hexagon', () => {
      const path = VectorEngine.createPolygon({x: 50, y: 50}, 40, 6);
      expect(path).toBeDefined();
    });
  });

  describe('createStar', () => {
    it('should create 5-point star', () => {
      const path = VectorEngine.createStar({x: 50, y: 50}, 40, 20, 5);
      expect(path).toBeDefined();
    });
  });

  describe('hitTest', () => {
    it('should detect point inside rectangle', () => {
      const path = VectorEngine.createRectangle(0, 0, 100, 100);
      expect(VectorEngine.hitTest(path, {x: 50, y: 50})).toBe(true);
    });

    it('should detect point outside rectangle', () => {
      const path = VectorEngine.createRectangle(0, 0, 100, 100);
      expect(VectorEngine.hitTest(path, {x: 150, y: 150})).toBe(false);
    });

    it('should detect point on edge', () => {
      const path = VectorEngine.createRectangle(0, 0, 100, 100);
      expect(VectorEngine.hitTest(path, {x: 0, y: 0})).toBe(true);
    });
  });

  describe('transformPath', () => {
    it('should translate path', () => {
      const path = VectorEngine.createRectangle(0, 0, 100, 100);
      const transformed = VectorEngine.transformPath(path, {x: 50, y: 50});

      const bounds = transformed.getBounds();
      expect(bounds.x).toBeCloseTo(50, 1);
      expect(bounds.y).toBeCloseTo(50, 1);
    });

    it('should scale path', () => {
      const path = VectorEngine.createRectangle(0, 0, 100, 100);
      const transformed = VectorEngine.transformPath(path, {scaleX: 2, scaleY: 2});

      const bounds = transformed.getBounds();
      expect(bounds.width).toBeCloseTo(200, 1);
      expect(bounds.height).toBeCloseTo(200, 1);
    });
  });
});
