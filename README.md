# Vectoria — Offline Vector Illustration & Logo Studio

A fully offline iOS-first app built with React Native, Reanimated, and React Native Skia for professional vector illustration and logo design.

## Features

- **Fully Offline**: All features work without internet connectivity
- **Vector Drawing**: Pen tool, shapes, boolean operations
- **Typography**: Rich text editing with custom fonts
- **Export**: SVG, PDF, and PNG export
- **Gestures**: Intuitive gesture-based navigation
- **Animations**: Physics-based micro-interactions
- **Privacy-First**: All data stays on device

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

### Database

SQLite is used for local data persistence with the following tables:

- `documents`: Document metadata
- `artboards`: Artboard data
- `assets`: Asset library

### Vector Engine

The `VectorEngine` class provides:

- Path manipulation and boolean operations
- Hit testing
- Geometric transformations
- Shape creation utilities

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
