import api, { unwrap } from './api'

export const getCompanies = (params) => api.get('/companies', { params }).then(unwrap)

// Every company, no pagination - used for dropdowns
export const getAllCompanies = () => api.get('/companies', { params: { all: true } }).then(unwrap)

export const getCompanyById = (id) => api.get(`/companies/${id}`).then(unwrap)

export const getCompanyLeads = (id, params) =>
  api.get(`/companies/${id}/leads`, { params }).then(unwrap)

export const createCompany = (company) => api.post('/companies', company).then(unwrap)
