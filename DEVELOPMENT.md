# Vectoria Development Guide

## Implementation Status

This is a comprehensive React Native app implementation for Vectoria - an offline vector illustration and logo studio.

### Completed Features

#### Core Infrastructure ✅
- React Native 0.75+ project setup with TypeScript
- New Architecture (Fabric/TurboModules) ready
- Babel configuration with path aliases
- Metro bundler configuration
- TypeScript configuration with strict mode

#### Type System ✅
- Complete TypeScript type definitions
- Document, Artboard, Layer hierarchy
- Path commands and geometry types
- Export formats and options
- IAP product types
- Tool enumeration

#### State Management ✅
- Zustand stores:
  - `documentStore`: Document and artboard management
  - `canvasStore`: Canvas state, zoom, pan, tools
  - `assetStore`: Asset library management
  - `iapStore`: In-app purchase state

#### Database Layer ✅
- SQLite integration with react-native-sqlite-storage
- Schema for documents, artboards, and assets
- CRUD operations for all entities
- Indexed queries for performance
- JSON serialization for complex data

#### Theme System ✅
- Design tokens:
  - Color palette (primary, gray, semantic)
  - Spacing scale (8pt grid)
  - Typography (SF Pro fonts)
  - Shadows and elevation
  - Border radius
  - Animation timings
- Theme provider with React Context
- `useTheme` hook for components

#### Animation System ✅
- Reanimated 3 integration
- Custom animation hooks:
  - `usePressScaleSpring`: Press feedback
  - `useFocusTransition`: Focus animations
  - `useDismissSwipe`: Swipe-to-dismiss
  - `useRevealFling`: Reveal animations
  - `useElevationSpring`: Depth effects

#### Component Library ✅
Core components implemented:
- Button (4 variants, 3 sizes)
- IconButton (3 variants, 3 sizes)
- Card (3 variants)
- ToolButton (with active state)
- TextInput (with label and error)
- Slider (with value display)
- ColorPicker (with modal)
- LayerItem (with visibility toggle)
- Panel (container with title)
- Modal (with backdrop)
- Spinner (loading indicator)
- Divider (horizontal/vertical)

#### Screens ✅
- **SplashScreen**: Physics-based logo animation with Skia
- **GalleryScreen**: Document grid with creation and opening
- **CanvasScreen**: Vector canvas with tools and gestures
- **AssetsScreen**: Asset library management
- **ExportScreen**: Export format selection
- **SettingsScreen**: Preferences and IAP status

#### Navigation ✅
- React Navigation v6 with native-stack
- Type-safe navigation with TypeScript
- Gesture-based navigation ready
- Screen transitions configured

#### Vector Engine ✅
`VectorEngine` class with:
- Path command to Skia path conversion
- Boolean operations (union, subtract, intersect, exclude)
- Hit testing
- Path transformations (translate, rotate, scale)
- Shape creation (rectangle, circle, ellipse, polygon, star)
- Path simplification
- Bounding box calculation

#### Export System ✅
`ExportUtils` class with:
- **SVG Export**: Full implementation
  - Layer hierarchy support
  - Path data conversion
  - Transform attributes
  - Fill and stroke styles
  - Text rendering
  - Group support
- **PNG Export**: Placeholder (requires native module)
- **PDF Export**: Placeholder (requires PDF library)

#### iOS Configuration ✅
- Podfile with React Native dependencies
- Info.plist with required permissions
- Photo library access descriptions
- File sharing enabled

### Pending Features

#### Components
The following components are referenced in the index but not yet implemented. These are standard UI components that would be implemented as the app develops:

- Dropdown, Tabs, Switch, Checkbox, Radio
- Badge, Avatar, Toast, Tooltip
- ContextMenu, Drawer, BottomSheet, Accordion
- Chip, List, Grid, Carousel
- Stepper, Timeline, Calendar, DatePicker, TimePicker
- SearchBar, FilterBar, SortButton, ActionSheet, Alert
- Breadcrumbs, Pagination, Rating, Skeleton, EmptyState
- ErrorBoundary, LoadingOverlay
- Image/File pickers, Crop tools
- Canvas-specific controls (Zoom, Pan, Rotate, Scale, Opacity)
- Editor panels (Gradient, Stroke, Shadow, Transform)
- Alignment and distribution tools
- Path editing components

#### Advanced Features
- **Pen Tool**: Bezier curve editing
- **Layer System**: Full hierarchy with drag-and-drop
- **Typography Tools**: Text editing and formatting
- **Gradient Editor**: Visual gradient creation
- **Boolean Operations UI**: Path combination tools
- **Asset Import**: Image and SVG import
- **IAP Integration**: Product purchase flow
- **Undo/Redo**: History management
- **Performance**: Vector caching, BVH hit-testing
- **Accessibility**: Full VoiceOver support

## Architecture Decisions

### Offline-First Design
- All data stored locally in SQLite
- No external API dependencies
- Deterministic behavior
- Privacy-focused

### Performance Strategy
- Skia for hardware-accelerated rendering
- Shared values for 60fps animations
- Lazy loading of assets
- Vector caching (to be implemented)

### State Management
- Zustand for simplicity and performance
- Separate stores for different concerns
- Minimal re-renders with selective subscriptions

### Type Safety
- Strict TypeScript throughout
- Discriminated unions for layers
- Type-safe navigation
- Compile-time error catching

## Getting Started

```bash
# Install dependencies
npm install

# Install iOS dependencies
cd ios && pod install && cd ..

# Start Metro
npm start

# Run on iOS
npm run ios
```

## Next Steps

1. Implement remaining UI components as needed
2. Build pen tool with Skia path editing
3. Implement layer hierarchy with reordering
4. Add typography tools
5. Create gradient editor
6. Implement asset import
7. Set up IAP with react-native-iap
8. Add undo/redo system
9. Optimize rendering performance
10. Complete accessibility features

## Testing

```bash
# Run type checking
npm run typecheck

# Run linter
npm run lint

# Run tests (when implemented)
npm test
```

## Code Style

- Use functional components with hooks
- Prefer TypeScript interfaces over types for objects
- Use theme tokens instead of hardcoded values
- Implement accessibility from the start
- Follow React Native best practices

## Performance Targets

- 60fps scrolling and animations
- < 100ms response to user input
- < 2s app startup time
- < 500ms document load time
- Smooth canvas operations at any zoom level

## Build for Production

```bash
# iOS
cd ios
pod install
xcodebuild -workspace Vectoria.xcworkspace -scheme Vectoria -configuration Release
```

## License

Proprietary - All rights reserved
