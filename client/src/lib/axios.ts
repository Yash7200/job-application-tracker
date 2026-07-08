import axios from 'axios';
import { API_BASE_URL } from '@/config/constants';

const api = axios.create({ baseURL: API_BASE_URL });

let store: any;

const injectStore = (_store: any) => {
  store = _store;
};

api.interceptors.request.use((config) => {
    if (store) {
      const token = store.getState().auth.token;
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
}, (error) => Promise.reject(error))

export {
    injectStore,
}
export default api;
