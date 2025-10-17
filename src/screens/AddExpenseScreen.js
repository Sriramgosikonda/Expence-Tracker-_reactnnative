import React from 'react';
import { View, StyleSheet } from 'react-native';
import { storage } from '../utils/storage';
import AddExpenseForm from '../components/AddExpenseForm';

const AddExpenseScreen = ({ navigation, route }) => {
  const expense = route.params?.expense;

  const handleSubmit = async (expenseData) => {
    try {
      if (expense) {
        // Update existing expense
        await storage.updateExpense({ ...expenseData, id: expense.id });
      } else {
        // Add new expense
        await storage.saveExpense(expenseData);
      }
      navigation.goBack();
    } catch (error) {
      console.error('Error saving expense:', error);
      alert('Failed to save expense. Please try again.');
    }
  };

  const handleCancel = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <AddExpenseForm
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        initialData={expense || {}}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});

export default AddExpenseScreen;
