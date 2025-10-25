import {Artboard, Layer, ExportFormat, ExportOptions, PathCommand} from '@/types';
import RNFS from 'react-native-fs';

export class ExportUtils {
  /**
   * Export artboard to SVG
   */
  static async exportToSVG(artboard: Artboard): Promise<string> {
    const svgContent = this.generateSVG(artboard);
    const filePath = `${RNFS.DocumentDirectoryPath}/${artboard.name}.svg`;

    await RNFS.writeFile(filePath, svgContent, 'utf8');
    return filePath;
  }

  /**
   * Generate SVG content from artboard
   */
  private static generateSVG(artboard: Artboard): string {
    const {width, height, backgroundColor, layers} = artboard;

    let svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${width}" height="${height}" fill="${backgroundColor}"/>
`;

    layers.forEach((layer) => {
      svg += this.layerToSVG(layer);
    });

    svg += '</svg>';
    return svg;
  }

  /**
   * Convert layer to SVG element
   */
  private static layerToSVG(layer: Layer, indent = '  '): string {
    if (!layer.visible) return '';

    let svg = '';
    const opacity = layer.opacity < 1 ? ` opacity="${layer.opacity}"` : '';
    const transform = this.generateTransform(layer.transform);

    switch (layer.type) {
      case 'shape':
      case 'path':
        if ('path' in layer) {
          const pathData = this.commandsToSVGPath(layer.path.commands);
          const fill = layer.style?.fill?.color || 'none';
          const stroke = layer.style?.stroke?.color || 'none';
          const strokeWidth = layer.style?.stroke?.width || 0;

          svg += `${indent}<path d="${pathData}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}"${opacity}${transform}/>\n`;
        }
        break;

      case 'text':
        if ('content' in layer) {
          svg += `${indent}<text x="${layer.transform.x}" y="${layer.transform.y}" font-family="${layer.fontFamily}" font-size="${layer.fontSize}"${opacity}${transform}>${layer.content}</text>\n`;
        }
        break;

      case 'group':
        if ('children' in layer) {
          svg += `${indent}<g${opacity}${transform}>\n`;
          layer.children.forEach((child) => {
            svg += this.layerToSVG(child, indent + '  ');
          });
          svg += `${indent}</g>\n`;
        }
        break;
    }

    return svg;
  }

  /**
   * Convert path commands to SVG path data
   */
  private static commandsToSVGPath(commands: PathCommand[]): string {
    return commands
      .map((cmd) => {
        switch (cmd.type) {
          case 'M':
            return `M ${cmd.x} ${cmd.y}`;
          case 'L':
            return `L ${cmd.x} ${cmd.y}`;
          case 'C':
            return `C ${cmd.x1} ${cmd.y1} ${cmd.x2} ${cmd.y2} ${cmd.x} ${cmd.y}`;
          case 'Q':
            return `Q ${cmd.x1} ${cmd.y1} ${cmd.x} ${cmd.y}`;
          case 'Z':
            return 'Z';
        }
      })
      .join(' ');
  }

  /**
   * Generate SVG transform attribute
   */
  private static generateTransform(transform: {
    x: number;
    y: number;
    rotation: number;
    scaleX: number;
    scaleY: number;
  }): string {
    const transforms: string[] = [];

    if (transform.x !== 0 || transform.y !== 0) {
      transforms.push(`translate(${transform.x}, ${transform.y})`);
    }

    if (transform.rotation !== 0) {
      transforms.push(`rotate(${transform.rotation})`);
    }

    if (transform.scaleX !== 1 || transform.scaleY !== 1) {
      transforms.push(`scale(${transform.scaleX}, ${transform.scaleY})`);
    }

    return transforms.length > 0 ? ` transform="${transforms.join(' ')}"` : '';
  }

  /**
   * Export to PNG (placeholder - would use native module)
   */
  static async exportToPNG(
    artboard: Artboard,
    scale: number = 1
  ): Promise<string> {
    // This would typically use a native module to render the artboard
    // For now, we'll return a placeholder
    const filePath = `${RNFS.DocumentDirectoryPath}/${artboard.name}.png`;
    console.log('PNG export not yet implemented');
    return filePath;
  }

  /**
   * Export to PDF (placeholder)
   */
  static async exportToPDF(artboard: Artboard): Promise<string> {
    // PDF export would require a PDF generation library
    const filePath = `${RNFS.DocumentDirectoryPath}/${artboard.name}.pdf`;
    console.log('PDF export not yet implemented');
    return filePath;
  }

  /**
   * Main export function
   */
  static async exportArtboard(
    artboard: Artboard,
    options: ExportOptions
  ): Promise<string> {
    switch (options.format) {
      case ExportFormat.SVG:
        return this.exportToSVG(artboard);
      case ExportFormat.PNG:
        return this.exportToPNG(artboard, options.scale);
      case ExportFormat.PDF:
        return this.exportToPDF(artboard);
      default:
        throw new Error(`Unsupported export format: ${options.format}`);
    }
  }
}
