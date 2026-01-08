import axios from 'axios';

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

// Add a request interceptor to attach the Token to every request
API.interceptors.request.use((req) => {
    const user = localStorage.getItem('user');
    if (user) {
        const { token } = JSON.parse(user);
        req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
});

export default API;