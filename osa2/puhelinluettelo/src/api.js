import axios from 'axios'

const URL = import.meta.env.VITE_API_URL

export const readAllPersons = async () => (await axios.get(`${URL}/persons`)).data
export const readPerson = async (id) => (await axios.get(`${URL}/persons/${id}`)).data
export const createPerson = (data) => axios.post(`${URL}/persons`, data)
export const updatePerson = (id, data) => axios.put(`${URL}/persons/${id}`, data)
export const deletePerson = (id) => axios.delete(`${URL}/persons/${id}`)
