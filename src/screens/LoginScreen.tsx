import { useRef, useState } from 'react';
import { Text, type TextInputInstance, View } from 'react-native';
import CustomButton from '../components/CustomButton';
import FormScreen from '../components/FormScreen';
import TextField from '../components/TextField';
import { FONT_SIZE, FONT_WEIGHT, RADIUS, SPACING } from '../constants/theme';
import { useAuth } from '../context/AuthContext';
import { createStyles } from '../hooks/createStyles';
import type { RootScreenProps } from '../navigation/types';
import { authErrorMessage, resetPassword } from '../services/auth';
import { isFirebaseReady } from '../services/firebase';
import { showMessage } from '../utils/confirm';
import { validateEmail, validatePassword } from '../utils/validation';

export default function LoginScreen({ navigation }: RootScreenProps<'Login'>) {
  const styles = useStyles();
  const { login, startDemo } = useAuth();
  const passwordRef = useRef<TextInputInstance>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string | null; password?: string | null }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    const nextErrors = { email: validateEmail(email), password: validatePassword(password) };
    setErrors(nextErrors);
    setFormError(null);
    if (nextErrors.email || nextErrors.password) return;
    setLoading(true);
    try {
      await login(email, password);
    } catch (error) {
      setFormError(authErrorMessage(error));
      setLoading(false);
    }
  };

  const handleReset = async () => {
    const emailError = validateEmail(email);
    setErrors({ email: emailError });
    if (emailError) return;
    try {
      await resetPassword(email);
      showMessage('E-posta gönderildi', 'Bu adres kayıtlıysa şifre yenileme bağlantısı gelecek.');
    } catch (error) {
      setFormError(authErrorMessage(error));
    }
  };

  return (
    <FormScreen centered>
      <View style={styles.header}>
        <Text style={styles.title}>Seyahat Rehberi</Text>
        <Text style={styles.subtitle}>Şehirleri keşfet, planını yap, anılarını sakla.</Text>
      </View>
      {!isFirebaseReady && (
        <View style={styles.notice}>
          <Text style={styles.noticeText}>
            Firebase henüz ayarlanmadı. Demo modunda her şeyi deneyebilirsin; veriler yalnızca bu telefonda kalır.
          </Text>
          <CustomButton label="Demo moduyla devam et" onPress={startDemo} />
        </View>
      )}
      <TextField
        label="E-posta"
        value={email}
        onChangeText={setEmail}
        error={errors.email}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordRef.current?.focus()}
      />
      <TextField
        ref={passwordRef}
        label="Şifre"
        value={password}
        onChangeText={setPassword}
        error={errors.password}
        secureTextEntry
        autoCapitalize="none"
        autoComplete="current-password"
        returnKeyType="done"
        onSubmitEditing={handleLogin}
      />
      {formError ? (
        <Text accessibilityRole="alert" style={styles.error}>
          {formError}
        </Text>
      ) : null}
      <CustomButton
        label="Giriş yap"
        variant={isFirebaseReady ? 'primary' : 'secondary'}
        onPress={handleLogin}
        loading={loading}
      />
      <CustomButton label="Hesap oluştur" variant="secondary" onPress={() => navigation.navigate('Register')} />
      {isFirebaseReady && <CustomButton label="Şifremi unuttum" variant="secondary" onPress={handleReset} />}
    </FormScreen>
  );
}

const useStyles = createStyles((colors) => ({
  header: { gap: SPACING.sm, marginBottom: SPACING.md },
  title: { fontSize: FONT_SIZE.xxl, fontWeight: FONT_WEIGHT.bold, color: colors.primary },
  subtitle: { fontSize: FONT_SIZE.md, color: colors.muted },
  notice: { gap: SPACING.md, padding: SPACING.lg, borderRadius: RADIUS.md, backgroundColor: colors.primarySoft },
  noticeText: { fontSize: FONT_SIZE.md, color: colors.text },
  error: { fontSize: FONT_SIZE.md, color: colors.danger },
}));
