import React, {useState} from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {useTheme} from '@/theme/ThemeProvider';
import {Button} from '@/components/Button';
import {Card} from '@/components/Card';
import {ExportFormat} from '@/types';

export const ExportScreen = () => {
  const {colors, spacing, typography} = useTheme();
  const [selectedFormat, setSelectedFormat] = useState<ExportFormat>(ExportFormat.SVG);

  const handleExport = () => {
    // Export logic here
    console.log('Exporting as', selectedFormat);
  };

  return (
    <ScrollView
      style={[styles.container, {backgroundColor: colors.background.secondary}]}
      contentContainerStyle={{padding: spacing.lg}}
    >
      <Text
        style={{
          fontSize: typography.fontSize['2xl'],
          fontWeight: typography.fontWeight.bold,
          color: colors.text.primary,
          marginBottom: spacing.xl,
        }}
      >
        Export
      </Text>

      <Card variant="elevated" padding="lg" style={{marginBottom: spacing.lg}}>
        <Text
          style={{
            fontSize: typography.fontSize.lg,
            fontWeight: typography.fontWeight.semibold,
            color: colors.text.primary,
            marginBottom: spacing.md,
          }}
        >
          Format
        </Text>

        {[ExportFormat.SVG, ExportFormat.PDF, ExportFormat.PNG, ExportFormat.JPEG].map((format) => (
          <Button
            key={format}
            title={format.toUpperCase()}
            onPress={() => setSelectedFormat(format)}
            variant={selectedFormat === format ? 'primary' : 'outline'}
            style={{marginBottom: spacing.sm}}
            fullWidth
          />
        ))}
      </Card>

      <Card variant="elevated" padding="lg" style={{marginBottom: spacing.lg}}>
        <Text
          style={{
            fontSize: typography.fontSize.lg,
            fontWeight: typography.fontWeight.semibold,
            color: colors.text.primary,
            marginBottom: spacing.md,
          }}
        >
          Options
        </Text>
        <Text style={{color: colors.text.secondary}}>
          Selected format: {selectedFormat.toUpperCase()}
        </Text>
      </Card>

      <Button
        title="Export"
        onPress={handleExport}
        variant="primary"
        size="large"
        fullWidth
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
