export const calculations = {
  // Calculate total expenses
  calculateTotalExpenses(expenses) {
    return expenses.reduce((total, expense) => total + parseFloat(expense.amount), 0);
  },

  // Calculate expenses by category
  calculateExpensesByCategory(expenses) {
    const categoryTotals = {};
    expenses.forEach(expense => {
      const category = expense.category || 'Uncategorized';
      categoryTotals[category] = (categoryTotals[category] || 0) + parseFloat(expense.amount);
    });
    return categoryTotals;
  },

  // Calculate expenses by date range
  calculateExpensesByDateRange(expenses, startDate, endDate) {
    const filteredExpenses = expenses.filter(expense => {
      const expenseDate = new Date(expense.date);
      return expenseDate >= startDate && expenseDate <= endDate;
    });
    return this.calculateTotalExpenses(filteredExpenses);
  },

  // Calculate monthly expenses
  calculateMonthlyExpenses(expenses, year, month) {
    const monthlyExpenses = expenses.filter(expense => {
      const expenseDate = new Date(expense.date);
      return expenseDate.getFullYear() === year && expenseDate.getMonth() === month;
    });
    return this.calculateTotalExpenses(monthlyExpenses);
  },

  // Calculate savings goal progress
  calculateSavingsGoalProgress(goal) {
    const progress = (goal.currentAmount / goal.targetAmount) * 100;
    return Math.min(progress, 100); // Cap at 100%
  },

  // Calculate remaining amount for savings goal
  calculateRemainingAmount(goal) {
    return Math.max(goal.targetAmount - goal.currentAmount, 0);
  },

  // Calculate average daily expenses
  calculateAverageDailyExpenses(expenses, days = 30) {
    const total = this.calculateTotalExpenses(expenses);
    return total / days;
  },

  // Calculate expense trends (percentage change)
  calculateExpenseTrend(currentExpenses, previousExpenses) {
    if (previousExpenses.length === 0) return 0;
    const currentTotal = this.calculateTotalExpenses(currentExpenses);
    const previousTotal = this.calculateTotalExpenses(previousExpenses);
    if (previousTotal === 0) return currentTotal > 0 ? 100 : 0;
    return ((currentTotal - previousTotal) / previousTotal) * 100;
  },

  // Calculate budget utilization
  calculateBudgetUtilization(expenses, budget) {
    const totalExpenses = this.calculateTotalExpenses(expenses);
    return (totalExpenses / budget) * 100;
  },

  // Get top spending categories
  getTopSpendingCategories(expenses, limit = 5) {
    const categoryTotals = this.calculateExpensesByCategory(expenses);
    return Object.entries(categoryTotals)
      .sort(([, a], [, b]) => b - a)
      .slice(0, limit)
      .map(([category, amount]) => ({ category, amount }));
  },

  // Calculate weekly expenses
  calculateWeeklyExpenses(expenses) {
    const weeklyTotals = {};
    expenses.forEach(expense => {
      const date = new Date(expense.date);
      const weekStart = new Date(date);
      weekStart.setDate(date.getDate() - date.getDay()); // Start of week (Sunday)
      const weekKey = weekStart.toISOString().split('T')[0];
      weeklyTotals[weekKey] = (weeklyTotals[weekKey] || 0) + parseFloat(expense.amount);
    });
    return weeklyTotals;
  },

  // Calculate expense frequency
  calculateExpenseFrequency(expenses) {
    const frequency = {};
    expenses.forEach(expense => {
      const category = expense.category || 'Uncategorized';
      frequency[category] = (frequency[category] || 0) + 1;
    });
    return frequency;
  },

  // Calculate projected monthly expenses
  calculateProjectedMonthlyExpenses(expenses, currentDay) {
    const daysInMonth = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();
    const dailyAverage = this.calculateAverageDailyExpenses(expenses, currentDay);
    return dailyAverage * daysInMonth;
  },
};
