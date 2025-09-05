import React from 'react'
import { deleteTasks } from '../services/api'

const TaskList = () => {

  const handleDelete = async (id) => {
    try {
        await deleteTasks(id);
        onRefresh();
    } catch (err) {
        alert('Delete failed');
    }
  }

  return (
    <ul>
        {tasks.map((tasks) => {
           <li key={tasks._id}>
            <h2>{tasks.title}</h2>
            <p>{tasks.description}</p>
            <p>Due: {tasks.dueDate}</p>
            <p>Priority: {tasks.priority}</p>
            <p>Status: {tasks.status}</p>
            <button onClick={() => onEdit(task)}>Edit</button>
            <button onClick={() => handleDelete(task._id)}>Delete</button>
           </li>
        })}
    </ul>
  )
}

export default TaskList