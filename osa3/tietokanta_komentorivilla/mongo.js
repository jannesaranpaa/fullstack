const path = require('path')
const mongoose = require('mongoose')

require('dotenv').config({ path: path.join(__dirname, '.env.atlas'), quiet: true })

const [password, name, number, ...extra] = process.argv.slice(2)

const listing = password && name === undefined
const adding = password && name && number && extra.length === 0

if (!listing && !adding) {
    console.log('usage:')
    console.log('  node mongo.js <password>                  list all people')
    console.log('  node mongo.js <password> <name> <number>  add a person')
    process.exit(1)
}

if (!process.env.MONGODB_URI) {
    console.error('MONGODB_URI is missing from .env.atlas')
    process.exit(1)
}

// The cluster address and username come from .env.atlas, the password from the command line.
const url = new URL(process.env.MONGODB_URI)
url.password = encodeURIComponent(password)
url.pathname = '/phonebook'

const personSchema = new mongoose.Schema({
    name: String,
    number: String,
})

const Person = mongoose.model('Person', personSchema)

const addPerson = async () => {
    await new Person({ name, number }).save()
    console.log(`added ${name} number ${number} to phonebook`)
}

const listPersons = async () => {
    const persons = await Person.find({})
    console.log('phonebook:')
    persons.forEach(person => console.log(`${person.name} ${person.number}`))
}

const main = async () => {
    try {
        await mongoose.connect(url.toString(), { family: 4 })
        await (adding ? addPerson() : listPersons())
    } catch (error) {
        console.error('error:', error.message)
        process.exitCode = 1
    } finally {
        // Close only after the operation has finished.
        await mongoose.connection.close()
    }
}

main()
