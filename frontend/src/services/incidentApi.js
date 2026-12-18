import axios from 'axios'

const incidentApi = axios.create({
  baseURL: 'http://127.0.0.1:5001/api/incidents',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
})

export async function getIncidents() {
  const response = await incidentApi.get('/')
  return response.data
}

export async function createIncident(incident) {
  const response = await incidentApi.post('/', incident)
  return response.data
}

export async function updateIncident(id, incident) {
  const response = await incidentApi.put(`/${id}`, incident)
  return response.data
}

export async function deleteIncident(id) {
  const response = await incidentApi.delete(`/${id}`)
  return response.data
}
