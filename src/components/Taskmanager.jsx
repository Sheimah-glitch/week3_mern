import React, { useState } from 'react';
import useLocalStorage from '../hooks/usesocalstorage';
import Button from './button';

export default function TaskManager() {
  const [tasks, setTasks] = useLocalStorage('tasks', []);
  const [newTask, setNewTask] = useState('');

  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks([...tasks, { text: newTask, completed: false }]);
    setNewTask('');
  };

  const toggleTask = (index) => {
    const updated = tasks.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task
    );
    setTasks(updated);
  };

  const deleteTask = (index) => {
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated);
  };

  const filterTasks = (type) => {
    switch (type) {
      case 'active':
        return tasks.filter(task => !task.completed);
      case 'completed':
        return tasks.filter(task => task.completed);
      default:
        return tasks;
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white shadow rounded mt-6">
      <h2 className="text-2xl font-bold mb-4">Task Manager</h2>
      
      {/* Input */}
      <div className="flex gap-2 mb-4">
        <input
          className="border p-2 flex-grow rounded"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a new task"
        />
        <Button onClick={addTask} variant="primary">Add</Button>
      </div>

      {/* Task List */}
      <ul className="space-y-2">
        {tasks.map((task, index) => (
          <li key={index} className="flex items-center justify-between">
            <span
              onClick={() => toggleTask(index)}
              className={`cursor-pointer ${task.completed ? 'line-through text-gray-400' : ''}`}
            >
              {task.text}
            </span>
            <Button onClick={() => deleteTask(index)} variant="danger">Delete</Button>
          </li>
        ))}
      </ul>

      {/* Filters */}
      <div className="mt-4 flex gap-2">
        {['all', 'active', 'completed'].map(type => (
          <Button
            key={type}
            onClick={() => setTasks(filterTasks(type))}
            variant="secondary"
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </Button>
        ))}
      </div>
    </div>
  );
}
