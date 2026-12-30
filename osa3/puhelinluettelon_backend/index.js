require('dotenv').config()

const express = require('express')
const morgan = require('morgan')
const cors = require('cors')
const Person = require('./models/person')

morgan.token('body', (req) => {
    return req.method === 'POST' && req.body ? JSON.stringify(req.body) : ''
})

const app = express()

app.use(cors())
app.use(express.json())
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))
app.use(express.static('dist'))

app.get('/api/persons', async (request, response) => {
    const persons = await Person.find({})
    response.json(persons)
})

app.get('/api/persons/:id', async (request, response) => {
    const person = await Person.findById(request.params.id)

    if (person) {
        response.json(person)
    } else {
        response.status(404).end()
    }
})

app.delete('/api/persons/:id', async (request, response) => {
    await Person.findByIdAndDelete(request.params.id)
    response.status(204).end()
})

app.post('/api/persons', async (request, response) => {
    const { name, number } = request.body ?? {}

    if (!name) {
        return response.status(422).json({ error: 'missing required field: name' })
    }
    if (!number) {
        return response.status(422).json({ error: 'missing required field: number' })
    }
    if (await Person.exists({ name })) {
        return response.status(409).json({ error: 'name must be unique' })
    }

    const person = await new Person({ name, number }).save()
    response.status(201).json(person)
})

app.put('/api/persons/:id', async (request, response) => {
    const { number } = request.body ?? {}

    if (!number) {
        return response.status(422).json({ error: 'missing required field: number' })
    }

    const person = await Person.findByIdAndUpdate(
        request.params.id,
        { number },
        { returnDocument: 'after', runValidators: true }
    )

    if (person) {
        response.json(person)
    } else {
        response.status(404).end()
    }
})

app.get('/info', async (request, response) => {
    const amount = await Person.countDocuments()
    const date = new Date()
    const html = `<html><body>
<p>Phonebook has info for ${amount} people</p>
<p>${date}</p>
</body></html>`
    response.send(html)
})

app.use((error, request, response, next) => {
    console.error(error.message)

    if (response.headersSent) {
        return next(error)
    }
    if (error.name === 'CastError') {
        return response.status(400).json({ error: 'malformatted id' })
    }
    if (error.name === 'ValidationError') {
        const message = Object.values(error.errors).map(e => e.message).join(', ')
        return response.status(400).json({ error: message })
    }
    response.status(error.status || 500).json({ error: error.message })
})

const PORT = process.env.PORT || 3001
const HOST = process.env.HOST || '127.0.0.1'
app.listen(PORT, HOST, () => {
    console.log(`Server running on ${HOST}:${PORT}`)
})


