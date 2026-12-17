import AsyncStorage from '@react-native-async-storage/async-storage';
import { FirebaseError } from 'firebase/app';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import type { AppUser } from '../types';
import { firebase } from './firebase';

const DEMO_KEY = 'demo-active';
export const DEMO_USER: AppUser = { uid: 'demo', name: 'Gezgin', email: 'Demo modu' };

const ERROR_MESSAGES: Record<string, string> = {
  'auth/email-already-in-use': 'Bu e-posta zaten kayıtlı. Giriş yapmayı dene.',
  'auth/invalid-credential': 'E-posta veya şifre hatalı.',
  'auth/user-not-found': 'E-posta veya şifre hatalı.',
  'auth/wrong-password': 'E-posta veya şifre hatalı.',
  'auth/invalid-email': 'E-posta adresi geçersiz.',
  'auth/weak-password': 'Şifre çok zayıf, daha uzun bir şifre seç.',
  'auth/too-many-requests': 'Çok fazla deneme yapıldı. Biraz bekleyip tekrar dene.',
  'auth/network-request-failed': 'İnternet bağlantısı kurulamadı.',
  'auth/operation-not-allowed': 'Firebase konsolunda E-posta/Şifre girişi açılmamış.',
};

export function authErrorMessage(error: unknown): string {
  if (error instanceof FirebaseError) return ERROR_MESSAGES[error.code] ?? 'İşlem tamamlanamadı. Tekrar dene.';
  return error instanceof Error ? error.message : 'İşlem tamamlanamadı. Tekrar dene.';
}

function getFirebaseAuth() {
  if (!firebase) throw new Error('Firebase ayarlı değil. .env dosyasını doldur veya demo moduyla devam et.');
  return firebase.auth;
}

function toAppUser(user: User): AppUser {
  const email = user.email ?? '';
  return { uid: user.uid, name: user.displayName || email.split('@')[0], email };
}

/** Oturum değişikliklerini dinler, dinlemeyi bırakma fonksiyonu döner */
export function watchUser(onChange: (user: AppUser | null) => void): () => void {
  if (firebase) return onAuthStateChanged(firebase.auth, (user) => onChange(user ? toAppUser(user) : null));
  AsyncStorage.getItem(DEMO_KEY)
    .then((value) => onChange(value ? DEMO_USER : null))
    .catch(() => onChange(null));
  return () => undefined;
}

export async function login(email: string, password: string): Promise<AppUser> {
  const result = await signInWithEmailAndPassword(getFirebaseAuth(), email.trim(), password);
  return toAppUser(result.user);
}

export async function register(name: string, email: string, password: string): Promise<AppUser> {
  const result = await createUserWithEmailAndPassword(getFirebaseAuth(), email.trim(), password);
  await updateProfile(result.user, { displayName: name.trim() });
  return toAppUser(result.user);
}

export async function resetPassword(email: string): Promise<void> {
  await sendPasswordResetEmail(getFirebaseAuth(), email.trim());
}

export async function startDemo(): Promise<AppUser> {
  await AsyncStorage.setItem(DEMO_KEY, '1');
  return DEMO_USER;
}

export async function logout(): Promise<void> {
  if (firebase) await signOut(firebase.auth);
  else await AsyncStorage.removeItem(DEMO_KEY);
}
