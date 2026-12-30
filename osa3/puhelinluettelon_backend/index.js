const express = require('express')
const morgan = require('morgan')
const cors = require('cors')
const mongoose = require('mongoose')

require('dotenv').config()


morgan.token('body', (req) => {
    return req.method === 'POST' && req.body ? JSON.stringify(req.body) : ''
})

const app = express()

app.use(cors())
app.use(express.json())
app.use(morgan(":method :url :status :res[content-length] - :response-time ms :body"))
app.use(express.static('dist'))

const DB_URL = process.env.MONGODB_URI

mongoose.set('strictQuery', false)
mongoose.connect(DB_URL, { family: 4 })

const personSchema = new mongoose.Schema({
    id: String,
    name: String,
    number: String,
})

const Person = mongoose.model('Person', personSchema)

let persons = [
    {
        id: "1",
        name: "Arto Hellas",
        number: "040-123456"
    },
    {
        id: "2",
        name: "Ada Lovelace",
        number: "39-44-5323523"
    },
    {
        id: "3",
        name: "Dan Abramov",
        number: "12-43-234345"
    },
    {
        id: "4",
        name: "Mary Poppendieck",
        number: "39-23-6423122"
    },
]

app.get("/api/persons", (request, response) => {
    Person.find({}).then(res => {
        response.json(res)
    });
})

app.get("/api/persons/:id", (request, response) => {
    const id = request.params.id
    // const person = persons.find(person => person.id === id)
    const person = Person.find({ id: id })

    if (person) {
        response.json(person)
    }
    else {
        response.status(404).end()
    }
})

app.delete("/api/persons/:id", (request, response) => {
    const id = request.params.id
    // persons = persons.filter(person => person.id !== id)

    Person.deleteOne({ id: id })

    response.status(204).end()
})

app.post("/api/persons", (request, response) => {
    // const id = crypto.randomUUID()

    if (!request.body.name) {
        return response.status(422).json({ error: "missing required field: name" })
    }
    else if (!request.body.name || !request.body.number) {
        return response.status(422).json({ error: "missing required field: number" })
        // }
        // else if (Person.find({ name: request.body.name })) {
        // return response.status(409).json({ error: "name must be unique" })
    } else {
        console.log(request.body)
        const person = new Person(request.body)
        person.save()
        response.status(201).json(person).end()
    }
})

app.get("/info", (request, response) => {
    const amount = persons.length
    const date = new Date()
    const html = `<html><body>
<p>Phonebook has info for ${amount} people</p>
<p>${date}</p>
</body></html>`
    response.send(html)
})

const PORT = process.env.PORT || 3001
const HOST = process.env.HOST || '127.0.0.1'
app.listen(PORT, HOST, () => {
    console.log(`Server running on ${HOST}:${PORT}`)
})


