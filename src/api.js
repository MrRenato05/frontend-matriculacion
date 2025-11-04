import axios from 'axios'
export const BASE_URL = (import.meta.env.VITE_API_URL || 'http://100.82.47.108:9000/api').replace(/\/$/,'')
export const api = axios.create({ baseURL: BASE_URL, headers: { 'Content-Type': 'application/json' } })
export const Matriculaciones = {
  list: (params={}) => api.get('/matriculaciones/', { params }).then(r=>r.data),
  create: (payload) => api.post('/matriculaciones/', payload).then(r=>r.data),
  update: (id, payload) => api.put(`/matriculaciones/${id}/`, payload).then(r=>r.data),
  remove: (id) => api.delete(`/matriculaciones/${id}/`).then(r=>r.data),
}
