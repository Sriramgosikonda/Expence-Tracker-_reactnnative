import AsyncStorage from '@react-native-async-storage/async-storage';

const EXPENSES_KEY = '@expenses';
const SAVINGS_GOALS_KEY = '@savings_goals';

export const storage = {
  // Expenses
  async getExpenses() {
    try {
      const expenses = await AsyncStorage.getItem(EXPENSES_KEY);
      return expenses ? JSON.parse(expenses) : [];
    } catch (error) {
      console.error('Error getting expenses:', error);
      return [];
    }
  },

  async saveExpense(expense) {
    try {
      const expenses = await this.getExpenses();
      const newExpense = {
        ...expense,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      };
      expenses.push(newExpense);
      await AsyncStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses));
      return newExpense;
    } catch (error) {
      console.error('Error saving expense:', error);
      throw error;
    }
  },

  async updateExpense(updatedExpense) {
    try {
      const expenses = await this.getExpenses();
      const index = expenses.findIndex(exp => exp.id === updatedExpense.id);
      if (index !== -1) {
        expenses[index] = { ...updatedExpense, updatedAt: new Date().toISOString() };
        await AsyncStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses));
        return expenses[index];
      }
      throw new Error('Expense not found');
    } catch (error) {
      console.error('Error updating expense:', error);
      throw error;
    }
  },

  async deleteExpense(expenseId) {
    try {
      const expenses = await this.getExpenses();
      const filteredExpenses = expenses.filter(exp => exp.id !== expenseId);
      await AsyncStorage.setItem(EXPENSES_KEY, JSON.stringify(filteredExpenses));
    } catch (error) {
      console.error('Error deleting expense:', error);
      throw error;
    }
  },

  // Savings Goals
  async getSavingsGoals() {
    try {
      const goals = await AsyncStorage.getItem(SAVINGS_GOALS_KEY);
      return goals ? JSON.parse(goals) : [];
    } catch (error) {
      console.error('Error getting savings goals:', error);
      return [];
    }
  },

  async saveSavingsGoal(goal) {
    try {
      const goals = await this.getSavingsGoals();
      const newGoal = {
        ...goal,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        currentAmount: 0,
      };
      goals.push(newGoal);
      await AsyncStorage.setItem(SAVINGS_GOALS_KEY, JSON.stringify(goals));
      return newGoal;
    } catch (error) {
      console.error('Error saving savings goal:', error);
      throw error;
    }
  },

  async updateSavingsGoal(updatedGoal) {
    try {
      const goals = await this.getSavingsGoals();
      const index = goals.findIndex(goal => goal.id === updatedGoal.id);
      if (index !== -1) {
        goals[index] = { ...updatedGoal, updatedAt: new Date().toISOString() };
        await AsyncStorage.setItem(SAVINGS_GOALS_KEY, JSON.stringify(goals));
        return goals[index];
      }
      throw new Error('Savings goal not found');
    } catch (error) {
      console.error('Error updating savings goal:', error);
      throw error;
    }
  },

  async deleteSavingsGoal(goalId) {
    try {
      const goals = await this.getSavingsGoals();
      const filteredGoals = goals.filter(goal => goal.id !== goalId);
      await AsyncStorage.setItem(SAVINGS_GOALS_KEY, JSON.stringify(filteredGoals));
    } catch (error) {
      console.error('Error deleting savings goal:', error);
      throw error;
    }
  },

  // Clear all data (for testing)
  async clearAllData() {
    try {
      await AsyncStorage.multiRemove([EXPENSES_KEY, SAVINGS_GOALS_KEY]);
    } catch (error) {
      console.error('Error clearing data:', error);
      throw error;
    }
  },
};
