import React, {useState} from 'react';
import {View, TouchableOpacity, StyleSheet, Modal, Text} from 'react-native';
import {useTheme} from '@/theme/ThemeProvider';
import {Button} from './Button';

interface ColorPickerProps {
  color: string;
  onColorChange: (color: string) => void;
  label?: string;
}

export const ColorPicker: React.FC<ColorPickerProps> = ({
  color,
  onColorChange,
  label,
}) => {
  const {colors, spacing, borderRadius, typography} = useTheme();
  const [visible, setVisible] = useState(false);

  const presetColors = [
    '#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF',
    '#000000', '#FFFFFF', '#808080', '#FFA500', '#800080', '#FFC0CB',
  ];

  return (
    <View>
      {label && (
        <Text
          style={{
            color: colors.text.primary,
            fontSize: typography.fontSize.sm,
            fontWeight: typography.fontWeight.medium,
            marginBottom: spacing.xs,
          }}
        >
          {label}
        </Text>
      )}
      <TouchableOpacity
        onPress={() => setVisible(true)}
        style={[
          styles.swatch,
          {
            backgroundColor: color,
            borderRadius: borderRadius.md,
            borderWidth: 2,
            borderColor: colors.border.DEFAULT,
          },
        ]}
      />

      <Modal visible={visible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalContent,
              {
                backgroundColor: colors.background.primary,
                borderRadius: borderRadius.lg,
                padding: spacing.lg,
              },
            ]}
          >
            <Text
              style={{
                fontSize: typography.fontSize.lg,
                fontWeight: typography.fontWeight.semibold,
                color: colors.text.primary,
                marginBottom: spacing.md,
              }}
            >
              Select Color
            </Text>

            <View style={styles.colorGrid}>
              {presetColors.map((presetColor) => (
                <TouchableOpacity
                  key={presetColor}
                  onPress={() => {
                    onColorChange(presetColor);
                    setVisible(false);
                  }}
                  style={[
                    styles.colorOption,
                    {
                      backgroundColor: presetColor,
                      borderRadius: borderRadius.md,
                      borderWidth: color === presetColor ? 3 : 1,
                      borderColor: color === presetColor ? colors.primary[600] : colors.border.DEFAULT,
                    },
                  ]}
                />
              ))}
            </View>

            <Button
              title="Close"
              onPress={() => setVisible(false)}
              variant="outline"
              fullWidth
              style={{marginTop: spacing.lg}}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  swatch: {
    width: 60,
    height: 40,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '80%',
    maxWidth: 400,
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  colorOption: {
    width: 60,
    height: 60,
  },
});
