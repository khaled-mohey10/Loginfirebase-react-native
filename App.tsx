import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useGoogleAuth } from './keys/useGoogleAuth';
import HomeScreen from './HomeScreen';

export default function App() {
  const [user, setUser] = useState<any>(null);
  const { promptAsync } = useGoogleAuth(async (googleUser) => {
    setUser(googleUser);
    await AsyncStorage.setItem('user', JSON.stringify(googleUser)); // تخزين بيانات المستخدم
  });

  // تحميل المستخدم المخزن
  useEffect(() => {
    const loadUser = async () => {
      const storedUser = await AsyncStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    };
    loadUser();
  }, []);

  if (user) {
    return <HomeScreen user={user} setUser={setUser} />;
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.googleButton} onPress={() => promptAsync()}>
        <Text style={styles.googleButtonText}>Sign in with Google</Text>
      </TouchableOpacity>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4285F4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  googleButton: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  googleButtonText: {
    color: '#4285F4',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
