import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'https://rendez-vous-clinique.onrender.com';

export default function App() {
  const [status, setStatus] = useState('connexion…');

  useEffect(() => {
    fetch(`${API_URL}/health`)
      .then((response) => setStatus(response.ok ? 'en ligne' : 'inaccessible'))
      .catch(() => setStatus('inaccessible'));
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Clinique Physio Mont-Royal</Text>
      <Text>Serveur : {status}</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});