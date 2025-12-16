import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { storeCredentials, getCredentials } from './src/utils/secureStorage';

const App = () => {
  const [retrievedUsername, setRetrievedUsername] = useState<string | null>(null);
  const [status, setStatus] = useState('Checking for credentials...');

  useEffect(() => {
    const checkCredentials = async () => {
      // 🛡️ Sentinel: On app load, check if credentials already exist.
      const credentials = await getCredentials();
      if (credentials) {
        setRetrievedUsername(credentials.username);
        setStatus('Credentials loaded from secure storage.');
      } else {
        setStatus('No credentials found. Click to store.');
      }
    };

    checkCredentials();
  }, []);

  const handleStoreCredentials = async () => {
    // 🛡️ Sentinel: Storing credentials securely, not hardcoded.
    // In a real app, this would come from user input fields.
    const userInputUsername = 'user-from-input';
    const userInputPassword = 'password-from-input';

    await storeCredentials(userInputUsername, userInputPassword);
    setStatus('Credentials securely stored!');

    // Refresh the displayed username
    const credentials = await getCredentials();
    if (credentials) {
      setRetrievedUsername(credentials.username);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛡️ Sentinel Secure App 🛡️</Text>
      <Text style={styles.text}>{status}</Text>
      {retrievedUsername && (
        <Text style={styles.text}>
          Retrieved username: {retrievedUsername}
        </Text>
      )}
      <View style={styles.buttonContainer}>
        <Button
          title="Store Dummy Credentials"
          onPress={handleStoreCredentials}
          color="#00FF00"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1E1E1E',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#00FF00',
    marginBottom: 20,
  },
  text: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 10,
  },
  buttonContainer: {
    marginTop: 20,
  }
});

export default App;
