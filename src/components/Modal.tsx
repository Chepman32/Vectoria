import React, {ReactNode} from 'react';
import {Modal as RNModal, View, StyleSheet, TouchableOpacity} from 'react-native';
import {useTheme} from '@/theme/ThemeProvider';

interface ModalProps {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
}

export const Modal: React.FC<ModalProps> = ({visible, onClose, children}) => {
  const {colors, spacing, borderRadius} = useTheme();

  return (
    <RNModal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.backdrop} onPress={onClose} activeOpacity={1} />
        <View
          style={[
            styles.content,
            {
              backgroundColor: colors.background.primary,
              borderRadius: borderRadius.xl,
              padding: spacing.xl,
            },
          ]}
        >
          {children}
        </View>
      </View>
    </RNModal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  content: {
    width: '85%',
    maxWidth: 500,
  },
});
