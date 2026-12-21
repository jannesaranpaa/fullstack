import axios from 'axios'

const URL = "http://localhost:3001/persons"

export const readAllPersons = async () => {
    try {
        const request = await axios.get(URL)
        const data = await request.data
        return data
    }
    catch (err) {
        console.error("Error while fetching data: ", err)
        return []
    }
}

export const readPerson = async (id) => {
    try {
        const request = await axios.get(`${URL}/${id}`)
        const data = await request.data
        return data
    }
    catch (err) {
        console.error("Could not read person: ", err)
    }
}

export const createPerson = async (data) => {
    try {
        await axios.post(URL, data)
    }
    catch (err) {
        console.error("Could not create person: ", err)
    }
}

export const updatePerson = async (id, data) => {
    try {
        await axios.put(`${URL}/${id}`, data)
    }
    catch (err) {
        console.error("Could not update person: ", err)
    }
}

export const deletePerson = async (id) => {
    try {
        await axios.delete(`${URL}/${id}`)
    }
    catch (err) {
        console.error("Could not delete person: ", err)
    }
}
