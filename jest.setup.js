import 'react-native-gesture-handler/jestSetup';

// Mock React Native Skia
jest.mock('@shopify/react-native-skia', () => ({
  Skia: {
    Path: {
      Make: () => ({
        moveTo: jest.fn(),
        lineTo: jest.fn(),
        cubicTo: jest.fn(),
        quadTo: jest.fn(),
        close: jest.fn(),
        getBounds: () => ({x: 0, y: 0, width: 100, height: 100}),
        contains: () => true,
        copy: jest.fn(() => ({})),
        simplify: jest.fn(),
        transform: jest.fn(),
        addRect: jest.fn(),
        addCircle: jest.fn(),
        addOval: jest.fn(),
      }),
      MakeFromOp: () => ({}),
    },
    XYWHRect: (x, y, w, h) => ({x, y, width: w, height: h}),
    Matrix: () => ({
      translate: jest.fn(),
      rotate: jest.fn(),
      scale: jest.fn(),
    }),
  },
  Canvas: 'Canvas',
  Group: 'Group',
  Path: 'Path',
  Circle: 'Circle',
  Line: 'Line',
  Rect: 'Rect',
  LinearGradient: 'LinearGradient',
  vec: (x, y) => ({x, y}),
}));

// Mock React Native Reanimated
jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.default.call = () => {};
  return Reanimated;
});

// Mock IAP
jest.mock('react-native-iap', () => ({
  initConnection: jest.fn(),
  endConnection: jest.fn(),
  getProducts: jest.fn(() => Promise.resolve([])),
  getAvailablePurchases: jest.fn(() => Promise.resolve([])),
  requestPurchase: jest.fn(() => Promise.resolve({})),
  finishTransaction: jest.fn(() => Promise.resolve()),
  purchaseUpdatedListener: jest.fn(() => ({remove: jest.fn()})),
  purchaseErrorListener: jest.fn(() => ({remove: jest.fn()})),
}));

// Mock RNFS
jest.mock('react-native-fs', () => ({
  DocumentDirectoryPath: '/mock/path',
  mkdir: jest.fn(() => Promise.resolve()),
  copyFile: jest.fn(() => Promise.resolve()),
  readFile: jest.fn(() => Promise.resolve('')),
  writeFile: jest.fn(() => Promise.resolve()),
  unlink: jest.fn(() => Promise.resolve()),
  stat: jest.fn(() => Promise.resolve({size: 1024})),
  readDir: jest.fn(() => Promise.resolve([])),
}));

// Mock SQLite
jest.mock('react-native-sqlite-storage', () => ({
  DEBUG: jest.fn(),
  enablePromise: jest.fn(),
  openDatabase: jest.fn(() => Promise.resolve({
    executeSql: jest.fn(() => Promise.resolve([{rows: {length: 0, item: () => ({})}}])),
  })),
}));

// Silence console warnings in tests
global.console = {
  ...console,
  warn: jest.fn(),
  error: jest.fn(),
};
