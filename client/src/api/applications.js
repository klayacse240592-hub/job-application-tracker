import axios from 'axios'

const applicationsApi = axios.create({
  baseURL: 'http://localhost:5000/api/applications',
  headers: { 'Content-Type': 'application/json' },
})

export async function getApplications(status = '') {
  const { data } = await applicationsApi.get('/', {
    params: status ? { status } : {},
  })
  return data
}

export async function getStats() {
  const { data } = await applicationsApi.get('/stats')
  return data
}

export async function createApplication(application) {
  const { data } = await applicationsApi.post('/', application)
  return data
}

export async function updateApplication(id, application) {
  const { data } = await applicationsApi.put(`/${id}`, application)
  return data
}

export async function deleteApplication(id) {
  const { data } = await applicationsApi.delete(`/${id}`)
  return data
}
