import * as Keychain from 'react-native-keychain';

/**
 * Stores a username and password securely.
 *
 * @param {string} username - The username to store.
 * @param {string} password - The password to store.
 */
export const storeCredentials = async (username: string, password: string) => {
  try {
    // This is a security enhancement to ensure credentials are not stored in plaintext.
    // By using react-native-keychain, we leverage the device's secure storage (Keystore on Android, Keychain on iOS).
    await Keychain.setGenericPassword(username, password);
    console.log('Credentials stored securely.');
  } catch (error) {
    console.error('Security Error: Could not store credentials.', error);
  }
};

/**
 * Retrieves the stored credentials.
 *
 * @returns {Promise<Keychain.UserCredentials | null>} The stored credentials, or null if not found.
 */
export const getCredentials = async () => {
  try {
    const credentials = await Keychain.getGenericPassword();
    if (credentials) {
      return credentials;
    }
    return null;
  } catch (error) {
    console.error('Security Error: Could not retrieve credentials.', error);
    return null;
  }
};
