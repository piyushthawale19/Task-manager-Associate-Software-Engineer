import { useState, useEffect, useCallback } from 'react';
import { getTasks, createTask, updateTask, deleteTask } from '../services/api';

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await getTasks();
      setTasks(response.data);
    } catch (err) {
      setError('Failed to fetch tasks.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const addTask = async (taskData) => {
    try {
      const response = await createTask(taskData);
      setTasks((prevTasks) => [response.data, ...prevTasks]);
      return response.data;
    } catch (err) {
      throw new Error('Failed to add task.');
    }
  };

  const editTask = async (id, taskData) => {
    try {
      const response = await updateTask(id, taskData);
      setTasks((prevTasks) => prevTasks.map((t) => (t.id === id ? response.data : t)));
      return response.data;
    } catch (err) {
      throw new Error('Failed to update task.');
    }
  };

  const removeTask = async (id) => {
    try {
      await deleteTask(id);
      setTasks((prevTasks) => prevTasks.filter((t) => t.id !== id));
    } catch (err) {
      throw new Error('Failed to delete task.');
    }
  };

  const toggleStatus = async (task) => {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    return await editTask(task.id, { status: newStatus });
  };

  return {
    tasks,
    loading,
    error,
    addTask,
    editTask,
    removeTask,
    toggleStatus,
    refreshTasks: fetchTasks,
  };
};

export default useTasks;
