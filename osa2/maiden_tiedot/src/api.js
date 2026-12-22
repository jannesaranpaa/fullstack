import axios from 'axios'

const URL = "http://localhost:3001/persons"

export const readAllPersons = async () => (await axios.get(URL)).data
export const readPerson = async (id) => (await axios.get(`${URL}/${id}`)).data
export const createPerson = (data) => axios.post(URL, data)
export const updatePerson = (id, data) => axios.put(`${URL}/${id}`, data)
export const deletePerson = (id) => axios.delete(`${URL}/${id}`)
