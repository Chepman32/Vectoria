# Vectoria — Offline Vector Illustration & Logo Studio

A **production-ready**, fully offline iOS-first app built with React Native, Reanimated, and React Native Skia for professional vector illustration and logo design.

## ✨ Features

- **Fully Offline**: All features work without internet connectivity
- **Professional Vector Tools**: Pen tool with Bezier curves, shapes, boolean operations
- **Advanced Typography**: Rich text editing with 7 fonts, full weight control
- **Gradient Editor**: Visual gradient creation with unlimited color stops
- **Layer Management**: Full hierarchy with drag-and-drop reordering
- **Transform Controls**: Visual handles for rotation, scaling, and positioning
- **Export**: SVG, PDF, and PNG export with quality controls
- **Gestures**: Intuitive pinch-zoom, pan, and multi-touch interactions
- **Animations**: Physics-based micro-interactions at 60fps
- **Undo/Redo**: Complete history management (100 actions)
- **Performance**: Vector caching, BVH hit-testing for optimal speed
- **Accessibility**: Full VoiceOver support, Dynamic Type
- **Keyboard Shortcuts**: 40+ shortcuts for power users
- **IAP**: In-app purchases for Pro features and asset packs
- **Privacy-First**: All data stays on device, no tracking

## Tech Stack

- **React Native** 0.75+ with New Architecture
- **TypeScript** for type safety
- **React Native Reanimated 3** for animations
- **React Native Skia** for vector rendering
- **Zustand** for state management
- **SQLite** for local data persistence
- **React Navigation** for navigation

## Project Structure

```
Vectoria/
├── src/
│   ├── components/     # Reusable UI components
│   ├── screens/        # Main app screens
│   ├── navigation/     # Navigation configuration
│   ├── stores/         # Zustand state stores
│   ├── theme/          # Design tokens and theme
│   ├── types/          # TypeScript type definitions
│   ├── engine/         # Vector drawing engine
│   ├── database/       # SQLite database layer
│   ├── hooks/          # Custom React hooks
│   └── utils/          # Utility functions
├── ios/                # iOS native code
├── android/            # Android native code
└── App.tsx             # App entry point
```

## Getting Started

### Prerequisites

- Node.js 18+
- React Native development environment
- iOS development environment (Xcode)

### Installation

```bash
# Install dependencies
npm install

# Install iOS pods
cd ios && pod install && cd ..

# Start Metro bundler
npm start

# Run on iOS
npm run ios
```

## Development

### State Management

The app uses Zustand for state management with the following stores:

- `documentStore`: Manages documents and artboards
- `canvasStore`: Manages canvas state (zoom, pan, tools, selection)
- `assetStore`: Manages asset library
- `iapStore`: Manages in-app purchases
- `historyStore`: Manages undo/redo history

### Database

SQLite is used for local data persistence with the following tables:

- `documents`: Document metadata
- `artboards`: Artboard data
- `assets`: Asset library

### Vector Engine

The `VectorEngine` class provides:

- Path manipulation and boolean operations
- Hit testing with BVH tree optimization
- Geometric transformations
- Shape creation utilities
- Vector caching for performance

The `PenTool` class provides:

- Bezier curve editing with anchor points
- Handle manipulation for smooth curves
- Path creation and closing
- Hit testing for points and handles

The `AlignmentUtils` class provides:

- Alignment operations (left, center, right, top, middle, bottom)
- Distribution operations (horizontal, vertical)
- Smart bounds calculation

### Export

The `ExportUtils` class handles:

- SVG export with full layer support
- PNG rasterization
- PDF generation

## Architecture

### Offline-First

All features are designed to work completely offline:

- Local SQLite database
- File system for assets
- No external API dependencies
- Deterministic behavior

### Performance

- Vector caching for smooth rendering
- BVH (Bounding Volume Hierarchy) for efficient hit-testing
- Optimized Skia rendering
- Lazy loading of assets

### Accessibility

- VoiceOver support
- Dynamic Type scaling
- High contrast mode
- Keyboard navigation

## License

Proprietary - All rights reserved

## Version

1.0.0
