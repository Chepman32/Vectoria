// Core data types for Vectoria

export type UUID = string;

export interface Document {
  id: UUID;
  title: string;
  createdAt: string;
  updatedAt: string;
  thumbnailUri?: string;
  artboards: Artboard[];
}

export interface Artboard {
  id: UUID;
  documentId: UUID;
  name: string;
  width: number;
  height: number;
  backgroundColor: string;
  layers: Layer[];
  order: number;
}

export enum LayerType {
  Group = 'group',
  Shape = 'shape',
  Path = 'path',
  Text = 'text',
  Image = 'image',
}

export interface BaseLayer {
  id: UUID;
  type: LayerType;
  name: string;
  visible: boolean;
  locked: boolean;
  opacity: number;
  transform: Transform;
  blendMode: BlendMode;
  style?: Style;
  order: number;
}

export interface GroupLayer extends BaseLayer {
  type: LayerType.Group;
  children: Layer[];
}

export interface ShapeLayer extends BaseLayer {
  type: LayerType.Shape;
  shapeType: ShapeType;
  path: PathData;
}

export interface PathLayer extends BaseLayer {
  type: LayerType.Path;
  path: PathData;
}

export interface TextLayer extends BaseLayer {
  type: LayerType.Text;
  content: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: FontWeight;
  textAlign: TextAlign;
  lineHeight: number;
}

export interface ImageLayer extends BaseLayer {
  type: LayerType.Image;
  uri: string;
  width: number;
  height: number;
}

export type Layer = GroupLayer | ShapeLayer | PathLayer | TextLayer | ImageLayer;

export enum ShapeType {
  Rectangle = 'rectangle',
  Circle = 'circle',
  Ellipse = 'ellipse',
  Polygon = 'polygon',
  Star = 'star',
}

export interface Transform {
  x: number;
  y: number;
  rotation: number;
  scaleX: number;
  scaleY: number;
}

export enum BlendMode {
  Normal = 'normal',
  Multiply = 'multiply',
  Screen = 'screen',
  Overlay = 'overlay',
  Darken = 'darken',
  Lighten = 'lighten',
}

export interface Style {
  fill?: Fill;
  stroke?: Stroke;
  shadow?: Shadow;
}

export interface Fill {
  type: FillType;
  color?: string;
  gradient?: Gradient;
}

export enum FillType {
  Solid = 'solid',
  LinearGradient = 'linearGradient',
  RadialGradient = 'radialGradient',
}

export interface Gradient {
  type: 'linear' | 'radial';
  stops: GradientStop[];
  start: Point;
  end: Point;
}

export interface GradientStop {
  offset: number;
  color: string;
}

export interface Stroke {
  color: string;
  width: number;
  lineCap: 'butt' | 'round' | 'square';
  lineJoin: 'miter' | 'round' | 'bevel';
  dashArray?: number[];
}

export interface Shadow {
  color: string;
  offsetX: number;
  offsetY: number;
  blur: number;
}

export interface Point {
  x: number;
  y: number;
}

export interface PathData {
  commands: PathCommand[];
}

export type PathCommand =
  | {type: 'M'; x: number; y: number}
  | {type: 'L'; x: number; y: number}
  | {type: 'C'; x1: number; y1: number; x2: number; y2: number; x: number; y: number}
  | {type: 'Q'; x1: number; y1: number; x: number; y: number}
  | {type: 'Z'};

export enum FontWeight {
  Thin = '100',
  ExtraLight = '200',
  Light = '300',
  Regular = '400',
  Medium = '500',
  SemiBold = '600',
  Bold = '700',
  ExtraBold = '800',
  Black = '900',
}

export enum TextAlign {
  Left = 'left',
  Center = 'center',
  Right = 'right',
  Justify = 'justify',
}

export interface Asset {
  id: UUID;
  type: AssetType;
  name: string;
  uri: string;
  thumbnailUri?: string;
  createdAt: string;
  tags: string[];
}

export enum AssetType {
  Image = 'image',
  SVG = 'svg',
  Symbol = 'symbol',
}

export enum Tool {
  Select = 'select',
  Pen = 'pen',
  Shape = 'shape',
  Text = 'text',
  Eyedropper = 'eyedropper',
  Hand = 'hand',
  Zoom = 'zoom',
}

export enum ExportFormat {
  SVG = 'svg',
  PDF = 'pdf',
  PNG = 'png',
  JPEG = 'jpeg',
}

export interface ExportOptions {
  format: ExportFormat;
  scale: number;
  quality?: number;
  backgroundColor?: string;
  artboardIds?: UUID[];
}

export interface IAPProduct {
  id: string;
  type: 'consumable' | 'non-consumable' | 'subscription';
  title: string;
  description: string;
  price: string;
  currency: string;
}

export enum BooleanOperation {
  Union = 'union',
  Subtract = 'subtract',
  Intersect = 'intersect',
  Exclude = 'exclude',
}
