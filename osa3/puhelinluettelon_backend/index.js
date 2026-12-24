const express = require('express')
const morgan = require('morgan')
const cors = require('cors')


morgan.token('body', (req) => {
    return req.method === 'POST' && req.body ? JSON.stringify(req.body) : ''
})

const app = express()

app.use(cors())
app.use(express.json())
app.use(morgan(":method :url :status :res[content-length] - :response-time ms :body"))
app.use(express.static('dist'))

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
    response.json(persons)
})

app.get("/api/persons/:id", (request, response) => {
    const id = request.params.id
    const person = persons.find(person => person.id === id)

    if (person) {
        response.json(person)
    }
    else {
        response.status(404).end()
    }
})

app.delete("/api/persons/:id", (request, response) => {
    const id = request.params.id
    persons = persons.filter(person => person.id !== id)

    response.status(204).end()
})

app.post("/api/persons", (request, response) => {
    const id = crypto.randomUUID()
    const oldPerson = request.body
    const person = { ...oldPerson, id: id }

    if (!person.name) {
        return response.status(422).json({ error: "missing required field: name" })
    }
    else if (!person.name || !person.number) {
        return response.status(422).json({ error: "missing required field: number" })
    }
    else if (persons.find(p => p.name === person.name)) {
        return response.status(409).json({ error: "name must be unique" })
    } else {
        persons.push(person)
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


