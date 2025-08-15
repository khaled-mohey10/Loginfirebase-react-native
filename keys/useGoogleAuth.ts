import * as Google from 'expo-auth-session/providers/google';
import { useEffect } from 'react';
import { GoogleAuthProvider, signInWithCredential, signOut } from 'firebase/auth';
import { ANDROID_CLIENT_ID, IOS_CLIENT_ID, WEB_CLIENT_ID } from './oauthKeys';
import { auth } from './firebaseConfig';
import AsyncStorage from '@react-native-async-storage/async-storage';

export function useGoogleAuth(onSuccess: (user: any) => void) {
  const [request, response, promptAsync] = Google.useAuthRequest({
    androidClientId: ANDROID_CLIENT_ID,
    iosClientId: IOS_CLIENT_ID,
    webClientId: WEB_CLIENT_ID,
  });

  useEffect(() => {
    if (response?.type === "success" && response.authentication?.idToken) {
      const idToken = response.authentication.idToken;
      const credential = GoogleAuthProvider.credential(idToken);
      signInWithCredential(auth, credential)
        .then(async (userCred) => {
          await AsyncStorage.setItem('user', JSON.stringify(userCred.user));
          onSuccess(userCred.user);
        })
        .catch(error => console.log("Firebase sign-in error:", error));
    }
  }, [response]);

  return { promptAsync };
}

export async function logout() {
  await signOut(auth);
  await AsyncStorage.removeItem('user'); // مسح بيانات المستخدم
}
