import React from 'react';
import {View, Text, FlatList, StyleSheet, Image} from 'react-native';
import {useTheme} from '@/theme/ThemeProvider';
import {useAssetStore} from '@/stores/assetStore';
import {Card} from '@/components/Card';
import {Button} from '@/components/Button';

export const AssetsScreen = () => {
  const {colors, spacing, typography} = useTheme();
  const {assets} = useAssetStore();

  return (
    <View style={[styles.container, {backgroundColor: colors.background.secondary}]}>
      <View style={[styles.header, {padding: spacing.lg}]}>
        <Text
          style={{
            fontSize: typography.fontSize['2xl'],
            fontWeight: typography.fontWeight.bold,
            color: colors.text.primary,
          }}
        >
          Assets
        </Text>
        <Button title="Import" onPress={() => {}} variant="primary" />
      </View>

      {assets.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={{fontSize: typography.fontSize.lg, color: colors.text.secondary}}>
            No assets yet
          </Text>
        </View>
      ) : (
        <FlatList
          data={assets}
          numColumns={3}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{padding: spacing.lg}}
          renderItem={({item}) => (
            <Card variant="elevated" padding="sm" style={{margin: spacing.xs, flex: 1}}>
              <View
                style={{
                  width: '100%',
                  aspectRatio: 1,
                  backgroundColor: colors.gray[100],
                  borderRadius: 4,
                }}
              />
              <Text
                style={{
                  fontSize: typography.fontSize.xs,
                  color: colors.text.primary,
                  marginTop: spacing.xs,
                }}
                numberOfLines={1}
              >
                {item.name}
              </Text>
            </Card>
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
