import React from 'react';
import {View, Text, StyleSheet, ScrollView, Switch} from 'react-native';
import {useTheme} from '@/theme/ThemeProvider';
import {Card} from '@/components/Card';
import {Button} from '@/components/Button';
import {useIAPStore} from '@/stores/iapStore';

export const SettingsScreen = () => {
  const {colors, spacing, typography} = useTheme();
  const {isProUser} = useIAPStore();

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
        Settings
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
          Account
        </Text>
        <View style={styles.row}>
          <Text style={{color: colors.text.primary}}>Pro Version</Text>
          <Text style={{color: isProUser ? colors.success.DEFAULT : colors.text.secondary}}>
            {isProUser ? 'Active' : 'Inactive'}
          </Text>
        </View>
        {!isProUser && (
          <Button
            title="Upgrade to Pro"
            onPress={() => {}}
            variant="primary"
            style={{marginTop: spacing.md}}
            fullWidth
          />
        )}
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
          Preferences
        </Text>
        <View style={styles.row}>
          <Text style={{color: colors.text.primary}}>Show Grid</Text>
          <Switch value={true} onValueChange={() => {}} />
        </View>
        <View style={styles.row}>
          <Text style={{color: colors.text.primary}}>Snap to Grid</Text>
          <Switch value={false} onValueChange={() => {}} />
        </View>
      </Card>

      <Card variant="elevated" padding="lg">
        <Text
          style={{
            fontSize: typography.fontSize.lg,
            fontWeight: typography.fontWeight.semibold,
            color: colors.text.primary,
            marginBottom: spacing.md,
          }}
        >
          About
        </Text>
        <View style={styles.row}>
          <Text style={{color: colors.text.secondary}}>Version</Text>
          <Text style={{color: colors.text.secondary}}>1.0.0</Text>
        </View>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
});
