import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SPACING } from '../constants/theme';
import { createStyles } from '../hooks/createStyles';

/** Form ekranlarının ortak düzeni: klavye açılınca alanlar görünür kalır */
export default function FormScreen({ children, centered }: { children: ReactNode; centered?: boolean }) {
  const styles = useStyles();
  return (
    <SafeAreaView style={styles.fill} edges={centered ? ['top', 'bottom'] : ['bottom']}>
      <KeyboardAvoidingView
        style={styles.fill}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={centered ? 0 : 90}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[styles.content, centered && styles.centered]}
        >
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const useStyles = createStyles(() => ({
  fill: { flex: 1 },
  content: { padding: SPACING.lg, gap: SPACING.lg },
  centered: { flexGrow: 1, justifyContent: 'center' },
}));
