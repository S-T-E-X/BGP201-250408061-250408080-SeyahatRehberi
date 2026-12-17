import { useRef, useState } from 'react';
import { Text, type TextInputInstance } from 'react-native';
import CustomButton from '../components/CustomButton';
import FormScreen from '../components/FormScreen';
import TextField from '../components/TextField';
import { FONT_SIZE } from '../constants/theme';
import { useAuth } from '../context/AuthContext';
import { createStyles } from '../hooks/createStyles';
import { authErrorMessage } from '../services/auth';
import { validateEmail, validateName, validatePassword, validatePasswordMatch } from '../utils/validation';

interface RegisterErrors {
  name?: string | null;
  email?: string | null;
  password?: string | null;
  repeat?: string | null;
}

export default function RegisterScreen() {
  const styles = useStyles();
  const { register } = useAuth();
  const emailRef = useRef<TextInputInstance>(null);
  const passwordRef = useRef<TextInputInstance>(null);
  const repeatRef = useRef<TextInputInstance>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [repeat, setRepeat] = useState('');
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    const nextErrors: RegisterErrors = {
      name: validateName(name),
      email: validateEmail(email),
      password: validatePassword(password),
      repeat: validatePasswordMatch(password, repeat),
    };
    setErrors(nextErrors);
    setFormError(null);
    if (Object.values(nextErrors).some(Boolean)) return;
    setLoading(true);
    try {
      await register(name, email, password);
    } catch (error) {
      setFormError(authErrorMessage(error));
      setLoading(false);
    }
  };

  return (
    <FormScreen>
      <TextField
        label="Ad soyad"
        value={name}
        onChangeText={setName}
        error={errors.name}
        autoComplete="name"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => emailRef.current?.focus()}
      />
      <TextField
        ref={emailRef}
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
        autoComplete="new-password"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => repeatRef.current?.focus()}
      />
      <TextField
        ref={repeatRef}
        label="Şifre (tekrar)"
        value={repeat}
        onChangeText={setRepeat}
        error={errors.repeat}
        secureTextEntry
        autoCapitalize="none"
        returnKeyType="done"
        onSubmitEditing={handleRegister}
      />
      {formError ? (
        <Text accessibilityRole="alert" style={styles.error}>
          {formError}
        </Text>
      ) : null}
      <CustomButton label="Hesap oluştur" onPress={handleRegister} loading={loading} />
    </FormScreen>
  );
}

const useStyles = createStyles((colors) => ({
  error: { fontSize: FONT_SIZE.md, color: colors.danger },
}));
