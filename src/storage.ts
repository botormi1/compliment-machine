import AsyncStorage from '@react-native-async-storage/async-storage';

// read a saved list from this device, or an empty list when nothing is saved yet
export async function loadList(key: string): Promise<string[]> {
  const saved = await AsyncStorage.getItem(key);
  if (saved === null) return [];
  return JSON.parse(saved);
}

// save a list on this device
export async function saveList(key: string, list: string[]) {
  await AsyncStorage.setItem(key, JSON.stringify(list));
}
