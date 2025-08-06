import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'transactions';

export const saveTransaction = async (newTransaction) => {
  try {
    const existing = await AsyncStorage.getItem(STORAGE_KEY);
    const transactions = existing ? JSON.parse(existing) : [];

    const updated = [newTransaction, ...transactions];
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Error saving transaction:', error);
  }
};

export const getTransactions = async () => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading transactions:', error);
    return [];
  }
};

export const deleteTransaction = async (id) => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    const transactions = data ? JSON.parse(data) : [];
    const filtered = transactions.filter(txn => txn.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting transaction:', error);
  }
};
