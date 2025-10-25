import React, {useState} from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {useTheme} from '@/theme/ThemeProvider';
import {TextLayer, FontWeight, TextAlign} from '@/types';
import {Button} from './Button';
import {Slider} from './Slider';
import {Panel} from './Panel';

interface TypographyPanelProps {
  layer: TextLayer | null;
  onUpdate: (updates: Partial<TextLayer>) => void;
}

const FONT_FAMILIES = [
  'SF Pro Text',
  'SF Pro Display',
  'SF Mono',
  'Helvetica Neue',
  'Arial',
  'Georgia',
  'Times New Roman',
];

const FONT_WEIGHTS: Array<{label: string; value: FontWeight}> = [
  {label: 'Thin', value: FontWeight.Thin},
  {label: 'Light', value: FontWeight.Light},
  {label: 'Regular', value: FontWeight.Regular},
  {label: 'Medium', value: FontWeight.Medium},
  {label: 'SemiBold', value: FontWeight.SemiBold},
  {label: 'Bold', value: FontWeight.Bold},
  {label: 'Black', value: FontWeight.Black},
];

const TEXT_ALIGNS: Array<{label: string; value: TextAlign; icon: string}> = [
  {label: 'Left', value: TextAlign.Left, icon: '⬅'},
  {label: 'Center', value: TextAlign.Center, icon: '⬌'},
  {label: 'Right', value: TextAlign.Right, icon: '➡'},
  {label: 'Justify', value: TextAlign.Justify, icon: '⬌'},
];

export const TypographyPanel: React.FC<TypographyPanelProps> = ({layer, onUpdate}) => {
  const {colors, spacing, typography} = useTheme();

  if (!layer) {
    return (
      <View style={[styles.container, {padding: spacing.lg}]}>
        <Text style={{color: colors.text.secondary, textAlign: 'center'}}>
          Select a text layer to edit
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, {backgroundColor: colors.background.secondary}]}
      contentContainerStyle={{padding: spacing.lg}}
    >
      <Panel title="Font">
        <View style={{gap: spacing.md}}>
          <Text style={{color: colors.text.secondary, fontSize: typography.fontSize.sm}}>
            Font Family
          </Text>
          <View style={styles.fontGrid}>
            {FONT_FAMILIES.map((font) => (
              <Button
                key={font}
                title={font}
                onPress={() => onUpdate({fontFamily: font})}
                variant={layer.fontFamily === font ? 'primary' : 'outline'}
                size="small"
              />
            ))}
          </View>
        </View>
      </Panel>

      <Panel title="Weight">
        <View style={styles.weightGrid}>
          {FONT_WEIGHTS.map((weight) => (
            <Button
              key={weight.value}
              title={weight.label}
              onPress={() => onUpdate({fontWeight: weight.value})}
              variant={layer.fontWeight === weight.value ? 'primary' : 'outline'}
              size="small"
            />
          ))}
        </View>
      </Panel>

      <Panel title="Size">
        <Slider
          value={layer.fontSize}
          min={8}
          max={144}
          step={1}
          onValueChange={(value) => onUpdate({fontSize: value})}
          showValue
        />
      </Panel>

      <Panel title="Alignment">
        <View style={styles.alignGrid}>
          {TEXT_ALIGNS.map((align) => (
            <Button
              key={align.value}
              title={`${align.icon} ${align.label}`}
              onPress={() => onUpdate({textAlign: align.value})}
              variant={layer.textAlign === align.value ? 'primary' : 'outline'}
              size="small"
            />
          ))}
        </View>
      </Panel>

      <Panel title="Line Height">
        <Slider
          value={layer.lineHeight}
          min={0.8}
          max={3}
          step={0.1}
          onValueChange={(value) => onUpdate({lineHeight: value})}
          showValue
        />
      </Panel>

      <Panel title="Content">
        <Text
          style={{
            color: colors.text.primary,
            fontSize: typography.fontSize.base,
            padding: spacing.md,
            backgroundColor: colors.background.primary,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: colors.border.DEFAULT,
            minHeight: 100,
          }}
        >
          {layer.content}
        </Text>
      </Panel>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  fontGrid: {
    gap: 8,
  },
  weightGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  alignGrid: {
    gap: 8,
  },
});
