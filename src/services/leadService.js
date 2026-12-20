import api, { unwrap } from './api'

export const getLeads = (params) => api.get('/leads', { params }).then(unwrap)

// Every lead, no pagination - used for dropdowns
export const getAllLeads = () => api.get('/leads', { params: { all: true } }).then(unwrap)

export const getLeadById = (id) => api.get(`/leads/${id}`).then(unwrap)

export const createLead = (lead) => api.post('/leads', lead).then(unwrap)

export const updateLead = (id, lead) => api.put(`/leads/${id}`, lead).then(unwrap)

export const updateLeadStatus = (id, status) =>
  api.patch(`/leads/${id}/status`, { status }).then(unwrap)

export const deleteLead = (id) => api.delete(`/leads/${id}`).then(unwrap)
