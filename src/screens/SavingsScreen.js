import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { storage } from '../utils/storage';
import { calculations } from '../utils/calculations';
import SavingsGoalForm from '../components/SavingsGoalForm';

const SavingsScreen = ({ navigation }) => {
  const [savingsGoals, setSavingsGoals] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);

  useEffect(() => {
    loadSavingsGoals();
  }, []);

  const loadSavingsGoals = async () => {
    try {
      const goals = await storage.getSavingsGoals();
      setSavingsGoals(goals);
    } catch (error) {
      console.error('Error loading savings goals:', error);
      Alert.alert('Error', 'Failed to load savings goals');
    }
  };

  const handleAddGoal = () => {
    setEditingGoal(null);
    setShowForm(true);
  };

  const handleEditGoal = (goal) => {
    setEditingGoal(goal);
    setShowForm(true);
  };

  const handleSubmitGoal = async (goalData) => {
    try {
      if (editingGoal) {
        await storage.updateSavingsGoal({ ...goalData, id: editingGoal.id });
      } else {
        await storage.saveSavingsGoal(goalData);
      }
      setShowForm(false);
      setEditingGoal(null);
      loadSavingsGoals();
    } catch (error) {
      console.error('Error saving savings goal:', error);
      Alert.alert('Error', 'Failed to save savings goal');
    }
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingGoal(null);
  };

  const handleDeleteGoal = (goalId) => {
    Alert.alert(
      'Delete Savings Goal',
      'Are you sure you want to delete this savings goal?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await storage.deleteSavingsGoal(goalId);
              loadSavingsGoals();
            } catch (error) {
              console.error('Error deleting savings goal:', error);
              Alert.alert('Error', 'Failed to delete savings goal');
            }
          },
        },
      ]
    );
  };

  if (showForm) {
    return (
      <View style={styles.container}>
        <SavingsGoalForm
          onSubmit={handleSubmitGoal}
          onCancel={handleCancelForm}
          initialData={editingGoal || {}}
        />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Savings Goals</Text>
        <TouchableOpacity style={styles.addButton} onPress={handleAddGoal}>
          <Text style={styles.addButtonText}>+ Add Goal</Text>
        </TouchableOpacity>
      </View>

      {savingsGoals.length > 0 ? (
        <View style={styles.goalsList}>
          {savingsGoals.map((goal) => {
            const progress = calculations.calculateSavingsGoalProgress(goal);
            const remaining = calculations.calculateRemainingAmount(goal);

            return (
              <TouchableOpacity
                key={goal.id}
                style={styles.goalCard}
                onPress={() => handleEditGoal(goal)}
              >
                <View style={styles.goalHeader}>
                  <Text style={styles.goalTitle}>{goal.title}</Text>
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => handleDeleteGoal(goal.id)}
                  >
                    <Text style={styles.deleteText}>×</Text>
                  </TouchableOpacity>
                </View>

                <Text style={styles.goalAmount}>
                  ${goal.currentAmount || 0} / ${goal.targetAmount}
                </Text>

                <View style={styles.progressContainer}>
                  <View style={styles.progressBar}>
                    <View
                      style={[
                        styles.progressFill,
                        { width: `${progress}%` },
                      ]}
                    />
                  </View>
                  <Text style={styles.progressText}>{progress.toFixed(1)}%</Text>
                </View>

                {remaining > 0 && (
                  <Text style={styles.remainingText}>
                    ${remaining.toFixed(2)} remaining
                  </Text>
                )}

                {goal.targetDate && (
                  <Text style={styles.targetDate}>
                    Target: {new Date(goal.targetDate).toLocaleDateString()}
                  </Text>
                )}

                {goal.description && (
                  <Text style={styles.description}>{goal.description}</Text>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>No savings goals yet</Text>
          <TouchableOpacity style={styles.emptyStateButton} onPress={handleAddGoal}>
            <Text style={styles.emptyStateButtonText}>Create Your First Goal</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  addButton: {
    backgroundColor: '#27ae60',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  goalsList: {
    padding: 16,
  },
  goalCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  goalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  deleteButton: {
    padding: 4,
  },
  deleteText: {
    fontSize: 24,
    color: '#e74c3c',
    fontWeight: 'bold',
  },
  goalAmount: {
    fontSize: 16,
    color: '#666',
    marginBottom: 12,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginRight: 8,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#27ae60',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#27ae60',
    minWidth: 40,
  },
  remainingText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  targetDate: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  emptyStateText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 16,
    textAlign: 'center',
  },
  emptyStateButton: {
    backgroundColor: '#27ae60',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  emptyStateButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default SavingsScreen;
