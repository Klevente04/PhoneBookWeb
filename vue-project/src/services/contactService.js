import api from './api'

export default {
  getAll(name = '') {
    return api.get('/contacts', { params: { name } })
  },
  create(contact) {
    return api.post('/contacts', contact)
  },
  update(id, contact) {
    return api.put(`/contacts/${id}`, contact)
  },
  delete(id) {
    return api.delete(`/contacts/${id}`)
  },
  exportVCF(id) {
    return api.get(`/contacts/${id}/export`, { responseType: 'blob' })
  }
}