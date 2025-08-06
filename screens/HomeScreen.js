import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { getTransactions } from '../utils/storage';
import { Dimensions } from 'react-native';
import { PieChart } from 'react-native-chart-kit';

export default function HomeScreen() {
  const [summary, setSummary] = useState({
    income: 0,
    expense: 0,
    balance: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const calculateSummary = async () => {
      setLoading(true);
      const transactions = await getTransactions();
      const currentMonth = new Date().getMonth();
      const currentYear = new Date().getFullYear();

      let income = 0;
      let expense = 0;

    //   for (const txn of transactions) {
    //     const txnDate = new Date(txn.date);
    //     if (
    //       txnDate.getMonth() === currentMonth &&
    //       txnDate.getFullYear() === currentYear
    //     ) {
    //       if (txn.type === 'income') {
    //         income += txn.amount;
    //       } else {
    //         expense += txn.amount;
    //       }
    //     }
    //   }

      const categoryTotals = {};
      for (const txn of transactions) {
        const txnDate = new Date(txn.date);
        if (txnDate.getMonth() === currentMonth && txnDate.getFullYear() === currentYear) {
          if (txn.type === 'income') income += txn.amount;
          else {
            expense += txn.amount;
            categoryTotals[txn.category] = (categoryTotals[txn.category] || 0) + txn.amount;
          }
        }
      }

      const chartData = Object.entries(categoryTotals).map(([category, amount], i) => ({
        name: category,
        amount,
        color: ['#e76f51', '#f4a261', '#2a9d8f', '#264653', '#ffb703'][i % 5],
        legendFontColor: '#000',
        legendFontSize: 12,
      }));


      setSummary({
        income,
        expense,
        balance: income - expense,
        chartData,
      });
      setLoading(false);
    };

    calculateSummary();
  }, []);

  const monthName = new Date().toLocaleString('default', { month: 'long' });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard - {monthName}</Text>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <View style={styles.card}>
          <Text style={styles.label}>Income</Text>
          <Text style={[styles.amount, { color: 'green' }]}>
            ₹{summary.income.toFixed(2)}
          </Text>

          <Text style={styles.label}>Expenses</Text>
          <Text style={[styles.amount, { color: 'red' }]}>
            ₹{summary.expense.toFixed(2)}
          </Text>

          <Text style={styles.label}>Balance</Text>
          <Text
            style={[
              styles.amount,
              { color: summary.balance >= 0 ? 'blue' : 'orange' },
            ]}
          >
            ₹{summary.balance.toFixed(2)}
          </Text>
        </View>
      )}
      {summary.expense > 0 && (
      <>
          <Text style={styles.label}>Spending by Category</Text>
          <PieChart
          data={summary.chartData}
          width={Dimensions.get('window').width - 40}
          height={180}
          chartConfig={{
              backgroundColor: '#fff',
              color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
          }}
          accessor="amount"
          backgroundColor="transparent"
          paddingLeft="10"
          absolute
          />
      </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    padding: 20,
    borderRadius: 12,
    backgroundColor: '#f2f2f2',
    elevation: 2,
    gap: 12,
  },
  label: {
    fontSize: 16,
    color: '#555',
  },
  amount: {
    fontSize: 22,
    fontWeight: 'bold',
  },
});
