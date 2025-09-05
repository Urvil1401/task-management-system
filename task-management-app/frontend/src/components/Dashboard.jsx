import React, { useEffect, useState } from 'react'
import TaskForm from './TaskForm';
import TaskList from './TaskList';

const Dashboard = () => {

  const [tasks, setTasks] = useState([]);
  const [currentTask, setCurrentTask] = useState(null);

  const fetchTasks = async () => {
    try {
        const { data } = await getTasks();
        setTasks(data);
    } catch (error) {
        alert('Fetch task failed');
    }
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleTaskUpdated = () => {
    setCurrentTask(null);
    fetchTasks();
  }

  return (
    <div>
      <h1>Task Dashboard</h1>
      <TaskForm currentTask={currentTask} onTaskUpdated={handleTaskUpdated}/>
      <TaskList tasks={tasks} onEdit={setCurrentTask} onRefresh={fetchTasks}/>
      <button onClick={()=> localStorage.removeItem('token')}>Logout</button>
    </div>
  )
}

export default Dashboard