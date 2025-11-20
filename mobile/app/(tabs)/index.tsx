import { Image } from 'expo-image';
import { Platform, StyleSheet, TouchableOpacity } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useRouter } from 'expo-router';
import { useAuth } from '@/context/AuthContext';

export default function HomeScreen() {
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">
          {isAuthenticated ? `Welcome, ${user?.name}!` : 'Welcome!'}
        </ThemedText>
        <HelloWave />
      </ThemedView>
      
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Authentication</ThemedText>
        <ThemedText>
          {isAuthenticated 
            ? 'You are logged in! Visit your profile to view your information.'
            : 'Get started by creating an account or logging in.'}
        </ThemedText>
        
        {isAuthenticated ? (
          <TouchableOpacity 
            style={styles.button}
            onPress={() => router.push('/(auth)/profile' as any)}
          >
            <ThemedText style={styles.buttonText}>View Profile</ThemedText>
          </TouchableOpacity>
        ) : (
          <ThemedView style={styles.buttonContainer}>
            <TouchableOpacity 
              style={styles.button}
              onPress={() => router.push('/(auth)/login' as any)}
            >
              <ThemedText style={styles.buttonText}>Login</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.button, styles.buttonSecondary]}
              onPress={() => router.push('/(auth)/register' as any)}
            >
              <ThemedText style={[styles.buttonText, styles.buttonTextSecondary]}>
                Register
              </ThemedText>
            </TouchableOpacity>
          </ThemedView>
        )}
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">About This App</ThemedText>
        <ThemedText>
          This is a React Native authentication demo with login, registration, and profile features.
          The backend API is built with Node.js and Express.
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  button: {
    flex: 1,
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonSecondary: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  buttonTextSecondary: {
    color: '#007AFF',
  },
});
