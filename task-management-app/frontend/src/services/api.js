import axios from 'axios';

const API = axios.create({ baseURL: '/api' })

API.interceptors.request.use((req)=>{
    if(localStorage.getItem('token')) {
        req.headers['auth-token'] = localStorage.getItem('token')
    }
    return req;
});

export const signup = (data) = API.post('/auth/signup', data);
export const login = (data) = API.post('/auth/login', data);
export const createTask = (data) = API.post('/tasks', data);
export const getTasks = (data) = API.get('/tasks', data);
export const updateTasks = (id, data) = API.put(`/tasks/${id}`, data);
export const deleteTasks = (id) = API.delete(`/tasks/${id}`);