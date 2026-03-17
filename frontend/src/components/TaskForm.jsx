import React, { useState } from 'react';
import InputField from './InputField';
import Button from './Button';

const TaskForm = ({ onSubmit, onCancel, initialData }) => {
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');

  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!title.trim()) return;
    setIsSubmitting(true);
    try {
      await onSubmit({ title, description });
      setTitle('');
      setDescription('');
    } catch (err) {
      setError(err.message || 'Failed to submit task.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8 animate-in fade-in slide-in-from-top-4 duration-300">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="text-red-600 text-sm mb-2">{error}</div>
        )}
        <div className="space-y-4">
          <InputField
            id="title"
            label="Title"
            type="text"
            required
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={isSubmitting}
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description (Optional)</label>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50 transition-colors"
              rows="3"
              placeholder="Add some details..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={isSubmitting}
            />
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-4">
          {onCancel && (
            <div className="w-24">
              <Button type="button" onClick={onCancel} variant="secondary">
                Cancel
              </Button>
            </div>
          )}
          <div className="w-32">
            <Button type="submit" disabled={isSubmitting} variant="primary">
              Create Task
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default TaskForm;
