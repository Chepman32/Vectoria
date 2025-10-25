import {PenTool, PenToolMode} from '../src/engine/PenTool';

describe('PenTool', () => {
  let penTool: PenTool;

  beforeEach(() => {
    penTool = new PenTool();
  });

  describe('addPoint', () => {
    it('should add a point to the path', () => {
      penTool.addPoint({x: 0, y: 0});
      expect(penTool.getCurrentPath().length).toBe(1);
    });

    it('should add multiple points', () => {
      penTool.addPoint({x: 0, y: 0});
      penTool.addPoint({x: 100, y: 0});
      penTool.addPoint({x: 100, y: 100});
      expect(penTool.getCurrentPath().length).toBe(3);
    });

    it('should auto-calculate smooth handles', () => {
      penTool.addPoint({x: 0, y: 0});
      penTool.addPoint({x: 100, y: 0});

      const path = penTool.getCurrentPath();
      expect(path[1].handleOut).toBeDefined();
    });
  });

  describe('selectPoint', () => {
    it('should select a point', () => {
      penTool.addPoint({x: 0, y: 0});
      penTool.addPoint({x: 100, y: 0});

      penTool.selectPoint(0);

      const path = penTool.getCurrentPath();
      expect(path[0].selected).toBe(true);
      expect(path[1].selected).toBe(false);
    });
  });

  describe('movePoint', () => {
    it('should move a point', () => {
      penTool.addPoint({x: 0, y: 0});
      penTool.movePoint(0, {x: 50, y: 50});

      const path = penTool.getCurrentPath();
      expect(path[0].point.x).toBe(50);
      expect(path[0].point.y).toBe(50);
    });

    it('should move handles with the point', () => {
      penTool.addPoint({x: 0, y: 0}, {x: 10, y: 10});
      penTool.movePoint(0, {x: 50, y: 50});

      const path = penTool.getCurrentPath();
      expect(path[0].handleOut).toBeDefined();
      expect(path[0].handleOut!.x).toBeGreaterThan(10);
    });
  });

  describe('deletePoint', () => {
    it('should delete a point', () => {
      penTool.addPoint({x: 0, y: 0});
      penTool.addPoint({x: 100, y: 0});
      penTool.addPoint({x: 100, y: 100});

      penTool.deletePoint(1);

      expect(penTool.getCurrentPath().length).toBe(2);
    });
  });

  describe('convertToPathCommands', () => {
    it('should convert to move and line commands', () => {
      penTool.addPoint({x: 0, y: 0});
      penTool.addPoint({x: 100, y: 0});

      const commands = penTool.convertToPathCommands();

      expect(commands[0].type).toBe('M');
      expect(commands[0]).toMatchObject({x: 0, y: 0});
    });

    it('should create closed path', () => {
      penTool.addPoint({x: 0, y: 0});
      penTool.addPoint({x: 100, y: 0});
      penTool.addPoint({x: 100, y: 100});
      penTool.closePath();

      const commands = penTool.convertToPathCommands();
      expect(commands.length).toBeGreaterThan(3);
    });
  });

  describe('hitTestPoint', () => {
    it('should detect hit on point', () => {
      penTool.addPoint({x: 50, y: 50});

      const hitIndex = penTool.hitTestPoint({x: 52, y: 52}, 10);
      expect(hitIndex).toBe(0);
    });

    it('should not detect hit far from point', () => {
      penTool.addPoint({x: 50, y: 50});

      const hitIndex = penTool.hitTestPoint({x: 200, y: 200}, 10);
      expect(hitIndex).toBe(-1);
    });
  });

  describe('clear', () => {
    it('should clear all points', () => {
      penTool.addPoint({x: 0, y: 0});
      penTool.addPoint({x: 100, y: 0});

      penTool.clear();

      expect(penTool.getCurrentPath().length).toBe(0);
    });
  });
});
