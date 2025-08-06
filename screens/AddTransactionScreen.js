import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { Picker } from '@react-native-picker/picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import { saveTransaction } from '../utils/storage';


export default function AddTransactionScreen({ navigation }) {
  const { control, handleSubmit, reset } = useForm();
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

//   const onSubmit = data => {
//         const transaction = {
//         ...data,
//         date: date.toISOString().split('T')[0],
//         amount: parseFloat(data.amount),
//         };
//         console.log('Submitted:', transaction);
//         Alert.alert('Transaction Added!', JSON.stringify(transaction, null, 2));
//         reset();
//         navigation.goBack(); // Go back to Home
//     };
    const onSubmit = async (data) => {
    const transaction = {
        ...data,
        id: Date.now().toString(), // unique ID
        date: date.toISOString().split('T')[0],
        amount: parseFloat(data.amount),
    };

    await saveTransaction(transaction);

    Alert.alert('Transaction Added!', JSON.stringify(transaction, null, 2));
    reset();
    navigation.goBack();
    };


  return (
    <View style={styles.container}>
      <Text style={styles.label}>Amount</Text>
      <Controller
        control={control}
        name="amount"
        rules={{ required: true }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            placeholder="Enter amount"
            onChangeText={onChange}
            value={value}
          />
        )}
      />

      <Text style={styles.label}>Type</Text>
      <Controller
        control={control}
        name="type"
        defaultValue="expense"
        render={({ field: { onChange, value } }) => (
          <Picker selectedValue={value} onValueChange={onChange} style={styles.input}>
            <Picker.Item label="Expense" value="expense" />
            <Picker.Item label="Income" value="income" />
          </Picker>
        )}
      />

      <Text style={styles.label}>Category</Text>
      <Controller
        control={control}
        name="category"
        defaultValue="Food"
        render={({ field: { onChange, value } }) => (
          <Picker selectedValue={value} onValueChange={onChange} style={styles.input}>
            <Picker.Item label="Food" value="Food" />
            <Picker.Item label="Travel" value="Travel" />
            <Picker.Item label="Bills" value="Bills" />
            <Picker.Item label="Shopping" value="Shopping" />
          </Picker>
        )}
      />

      <Text style={styles.label}>Description</Text>
      <Controller
        control={control}
        name="description"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Optional"
            onChangeText={onChange}
            value={value}
          />
        )}
      />

      <View style={styles.dateContainer}>
        <Text style={styles.label}>Date: {date.toDateString()}</Text>
        <Button
          title="Change Date"
          onPress={() => setShowDatePicker(true)}
        />
      </View>

      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(event, selectedDate) => {
            setShowDatePicker(false);
            if (selectedDate) setDate(selectedDate);
          }}
        />
      )}

      <Button title="Add Transaction" onPress={handleSubmit(onSubmit)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    borderRadius: 6,
  },
  label: {
    fontWeight: 'bold',
  },
  dateContainer: {
    marginVertical: 10,
    gap: 5,
  },
});
