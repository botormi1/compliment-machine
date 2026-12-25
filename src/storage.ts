// Saves lists on this device and loads them again, so they are still there after the app is closed.
// App.tsx uses it for your own compliments and your favorites.

import AsyncStorage from '@react-native-async-storage/async-storage';

/** Reads a saved list from this device. Gives back an empty list when nothing is saved yet. */
export async function loadList(key: string): Promise<string[]> {
  // await means: wait here until the device has answered. A function that uses it is marked async.
  const saved = await AsyncStorage.getItem(key);
  if (saved === null) return [];
  // the device gave us text, so turn it back into a list
  return JSON.parse(saved);
}

/** Saves a list on this device. It replaces the list saved before under the same key. */
export async function saveList(key: string, list: string[]) {
  // the device can only keep text, so JSON turns the list into text
  await AsyncStorage.setItem(key, JSON.stringify(list));
}
