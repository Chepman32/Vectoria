import {useHistoryStore, HistoryManager} from '../src/stores/historyStore';

describe('HistoryStore', () => {
  let manager: HistoryManager;

  beforeEach(() => {
    manager = new HistoryManager();
    manager.clear();
  });

  describe('recordAction', () => {
    it('should record an action', () => {
      manager.recordAction('layer.add', {layerId: '123'});

      expect(manager.canUndo()).toBe(true);
      expect(manager.canRedo()).toBe(false);
    });

    it('should record multiple actions', () => {
      manager.recordAction('layer.add', {layerId: '1'});
      manager.recordAction('layer.add', {layerId: '2'});
      manager.recordAction('layer.add', {layerId: '3'});

      expect(manager.canUndo()).toBe(true);
    });
  });

  describe('undo', () => {
    it('should undo last action', () => {
      manager.recordAction('layer.add', {layerId: '123'});

      const action = manager.undo();

      expect(action).not.toBeNull();
      expect(action?.type).toBe('layer.add');
      expect(action?.data.layerId).toBe('123');
    });

    it('should return null when no actions to undo', () => {
      const action = manager.undo();
      expect(action).toBeNull();
    });

    it('should undo multiple actions', () => {
      manager.recordAction('layer.add', {layerId: '1'});
      manager.recordAction('layer.add', {layerId: '2'});

      manager.undo();
      const action = manager.undo();

      expect(action?.data.layerId).toBe('1');
    });
  });

  describe('redo', () => {
    it('should redo undone action', () => {
      manager.recordAction('layer.add', {layerId: '123'});
      manager.undo();

      const action = manager.redo();

      expect(action).not.toBeNull();
      expect(action?.type).toBe('layer.add');
      expect(action?.data.layerId).toBe('123');
    });

    it('should return null when no actions to redo', () => {
      const action = manager.redo();
      expect(action).toBeNull();
    });

    it('should clear redo stack when new action is recorded', () => {
      manager.recordAction('layer.add', {layerId: '1'});
      manager.undo();

      manager.recordAction('layer.add', {layerId: '2'});

      expect(manager.canRedo()).toBe(false);
    });
  });

  describe('canUndo and canRedo', () => {
    it('should return correct undo/redo availability', () => {
      expect(manager.canUndo()).toBe(false);
      expect(manager.canRedo()).toBe(false);

      manager.recordAction('layer.add', {layerId: '1'});

      expect(manager.canUndo()).toBe(true);
      expect(manager.canRedo()).toBe(false);

      manager.undo();

      expect(manager.canUndo()).toBe(false);
      expect(manager.canRedo()).toBe(true);
    });
  });

  describe('clear', () => {
    it('should clear all history', () => {
      manager.recordAction('layer.add', {layerId: '1'});
      manager.recordAction('layer.add', {layerId: '2'});

      manager.clear();

      expect(manager.canUndo()).toBe(false);
      expect(manager.canRedo()).toBe(false);
    });
  });
});
