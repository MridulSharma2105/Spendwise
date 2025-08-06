import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Button,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { getTransactions } from '../utils/storage';
import { deleteTransaction } from '../utils/storage';

export default function TransactionsScreen({ navigation }) {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    const data = await getTransactions();
    setTransactions(data);
    setLoading(false);
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadData);
    return unsubscribe;
  }, [navigation]);

  const renderItem = ({ item }) => (
    <View style={styles.item}>
        <View style={{ flex: 1 }}>
        <Text style={styles.category}>{item.category}</Text>
        <Text>{item.description || 'No description'}</Text>
        <Text style={styles.date}>{item.date}</Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
        <Text
            style={[
            styles.amount,
            { color: item.type === 'income' ? 'green' : 'red' },
            ]}
        >
            {item.type === 'income' ? '+' : '-'} ₹{item.amount.toFixed(2)}
        </Text>
        <Text style={styles.delete} onPress={() => handleDelete(item.id)}>🗑 Delete</Text>
        </View>
    </View>
  );
  const handleDelete = async (id) => {
    await deleteTransaction(id);
    loadData(); // refresh list
  };
  return (
    <View style={styles.container}>
      <Button
        title="Add Transaction"
        onPress={() => navigation.navigate('Add Transaction')}
      />

      {loading ? (
        <ActivityIndicator size="large" style={{ marginTop: 20 }} />
      ) : (
        <FlatList
            data={transactions}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={{ marginTop: 20 }}
            onRefresh={loadData}
            refreshing={loading}
        />

      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  item: {
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
    backgroundColor: '#f4f4f4',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  category: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  date: {
    fontSize: 12,
    color: '#555',
  },
  amount: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  delete: {
    color: 'red',
    marginTop: 5,
    fontSize: 12,
  }

});
