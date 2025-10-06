// utils/secureStorage.ts
import * as SecureStore from 'expo-secure-store';

/**
 * Save a key-value pair in secure storage.
 * @param key - Unique identifier for the stored value
 * @param value - Value to store (must be a string)
 */
export async function saveItem(key: string, value: string): Promise<void> {
  try {
    await SecureStore.setItemAsync(key, value);
  } catch (e) {
    console.error('Error saving item:', e);
  }
}

/**
 * Get a stored value by key.
 * @param key - Unique identifier
 * @returns Stored value or null if not found
 */
export async function getItem(key: string): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(key);
  } catch (e) {
    console.error('Error fetching item:', e);
    return null;
  }
}

/**
 * Delete a stored value by key.
 * @param key - Unique identifier
 */
export async function deleteItem(key: string): Promise<void> {
  try {
    await SecureStore.deleteItemAsync(key);
  } catch (e) {
    console.error('Error deleting item:', e);
  }
}
