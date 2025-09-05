import React, { useEffect } from 'react'
import { createTask, updateTasks } from '../services/api';

const TaskForm = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [priority, setPriority] = useState('');
    const [status, setStatus] = useState('');

    useEffect(() => {
        if(currentTask) {
            setTitle(currentTask.title)
            setDescription(currentTask.description)
            setDueDate(currentTask.dueDate)
            setPriority(currentTask.priority)
            setStatus(currentTask.status)
        }
    }, [currentTask])

    const handleSubmit = async (e) => {
        e.preventDefault()
        const taskData = { title, description, dueDate, priority, status };
        try {
            if(currentTask){
                await updateTasks(currentTask._id, taskData)
            } else {
                await createTask(taskData)
            }
            onTaskUpdated();
        } catch (err) {
            alert('Task Failed')
        }
    }
    
  return (
    <form onSubmit={handleSubmit}>
       <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} 
       placeholder='Title' required />
       <textarea value={description} onChange={(e) => setDescription(e.target.value)}
        placeholder='Description'/>
       <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)}/>
       <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option value="low">low</option>
        <option value="medium">medium</option>
        <option value="high">high</option>
       </select>
       <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="pending">pending</option>
        <option value="in-progress">in-progress</option>
        <option value="completed">completed</option>
       </select>
       <button type='submit'>
        {currentTask ? 'Update' : 'Create'} Task
       </button>
    </form>
  )
}

export default TaskForm