import React from 'react';
import Button from '../components/button';

export default function Home() {
  return (
    <div className="p-10">
      <h2 className="text-3xl font-bold mb-4">Welcome to My App</h2>
      <Button variant="primary">Click Me</Button>
    </div>
  );
}
import React from 'react';
import TaskManager from '../components/Taskmanager';

export default function Home() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Welcome to My App</h1>
      <TaskManager />
    </div>
  );
}
