import React, {useEffect} from 'react';
import {View, Text, FlatList, StyleSheet, Dimensions} from 'react-native';
import {useTheme} from '@/theme/ThemeProvider';
import {useDocumentStore} from '@/stores/documentStore';
import {Button} from '@/components/Button';
import {Card} from '@/components/Card';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '@/navigation/types';

const {width} = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Gallery'>;

export const GalleryScreen = () => {
  const {colors, spacing, typography} = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const {documents, createDocument, setCurrentDocument} = useDocumentStore();

  const handleCreateNew = () => {
    const docId = createDocument('Untitled Document');
    setCurrentDocument(docId);
    navigation.navigate('Canvas');
  };

  const handleOpenDocument = (documentId: string) => {
    setCurrentDocument(documentId);
    navigation.navigate('Canvas');
  };

  return (
    <View style={[styles.container, {backgroundColor: colors.background.secondary}]}>
      <View style={[styles.header, {padding: spacing.lg}]}>
        <Text
          style={{
            fontSize: typography.fontSize['3xl'],
            fontWeight: typography.fontWeight.bold,
            color: colors.text.primary,
          }}
        >
          Vectoria
        </Text>
        <Button
          title="New Document"
          onPress={handleCreateNew}
          variant="primary"
        />
      </View>

      {documents.length === 0 ? (
        <View style={styles.emptyState}>
          <Text
            style={{
              fontSize: typography.fontSize.lg,
              color: colors.text.secondary,
              marginBottom: spacing.xl,
            }}
          >
            No documents yet
          </Text>
          <Button
            title="Create Your First Document"
            onPress={handleCreateNew}
            variant="primary"
            size="large"
          />
        </View>
      ) : (
        <FlatList
          data={documents}
          numColumns={2}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{padding: spacing.lg}}
          columnWrapperStyle={{justifyContent: 'space-between'}}
          renderItem={({item}) => (
            <Card
              variant="elevated"
              padding="md"
              style={{
                width: CARD_WIDTH,
                marginBottom: spacing.lg,
              }}
            >
              <View
                style={{
                  width: '100%',
                  height: CARD_WIDTH * 0.75,
                  backgroundColor: colors.gray[100],
                  borderRadius: 8,
                  marginBottom: spacing.md,
                }}
              />
              <Text
                style={{
                  fontSize: typography.fontSize.base,
                  fontWeight: typography.fontWeight.semibold,
                  color: colors.text.primary,
                  marginBottom: spacing.xs,
                }}
                numberOfLines={1}
              >
                {item.title}
              </Text>
              <Text
                style={{
                  fontSize: typography.fontSize.sm,
                  color: colors.text.secondary,
                  marginBottom: spacing.md,
                }}
              >
                {new Date(item.updatedAt).toLocaleDateString()}
              </Text>
              <Button
                title="Open"
                onPress={() => handleOpenDocument(item.id)}
                variant="primary"
                size="small"
                fullWidth
              />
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
