import React, { useState } from 'react';
import useTasks from '../hooks/useTasks';
import Navbar from '../components/Navbar';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import { Plus, CheckSquare, AlertCircle } from 'lucide-react';

const Dashboard = () => {
  const { tasks, loading, error, addTask, editTask, removeTask, toggleStatus } = useTasks();
  const [isAdding, setIsAdding] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const handleAddTask = async (taskData) => {
    await addTask(taskData);
    setIsAdding(false);
  };

  const handleEditTask = async (taskData) => {
    await editTask(editingTask.id, taskData);
    setEditingTask(null);
  };

  const handleToggleStatus = async (task) => {
    try {
      await toggleStatus(task);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeleteTask = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      await removeTask(id);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Your Tasks</h1>
          <button
            onClick={() => {
              setIsAdding(!isAdding);
              if (!isAdding) setEditingTask(null);
            }}
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            {isAdding ? 'Cancel' : 'Add Task'}
          </button>
        </div>

        {isAdding && <TaskForm onSubmit={handleAddTask} onCancel={() => setIsAdding(false)} />}

        {error && (
          <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded flex items-center gap-2 text-red-700 mb-8">
            <AlertCircle className="w-4 h-4" />
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading your tasks...</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="bg-white rounded-lg border-2 border-dashed border-gray-200 p-12 text-center">
            <CheckSquare className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900">No tasks yet</h3>
            <p className="text-gray-500">Get started by creating your first task above.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {tasks.map((task) => (
              editingTask && editingTask.id === task.id ? (
                <TaskForm 
                  key={`edit-${task.id}`} 
                  initialData={task} 
                  onSubmit={handleEditTask} 
                  onCancel={() => setEditingTask(null)} 
                />
              ) : (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggleStatus={handleToggleStatus}
                  onEdit={(t) => {
                    setIsAdding(false);
                    setEditingTask(t);
                  }}
                  onDelete={handleDeleteTask}
                />
              )
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
