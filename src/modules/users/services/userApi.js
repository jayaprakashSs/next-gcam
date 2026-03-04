import axios from '../../../lib/axios';

const userApi = {
    getAll: () => axios.get('/api/users'),
    getById: (id) => axios.get(`/api/users/${id}`),
    create: (data) => axios.post('/api/users', data),
    update: (id, data) => axios.put(`/api/users/${id}`, data),
    delete: (id) => axios.delete(`/api/users/${id}`),
};

export default userApi;
