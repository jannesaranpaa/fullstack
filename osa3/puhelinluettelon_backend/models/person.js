const mongoose = require('mongoose')

mongoose.set('strictQuery', false)

mongoose.connect(process.env.MONGODB_URI, { family: 4 })
    .then(() => console.log('connected to MongoDB'))
    .catch(error => console.error('error connecting to MongoDB:', error.message))

const personSchema = new mongoose.Schema({
    name: {
        type: String,
        minlength: [3, 'name must be at least 3 characters long'],
        required: true
    },
    number: {
        type: String,
        validate: {
            validator: v => v.length >= 8 && /^\d{2,3}-\d+$/.test(v),
            message: props => `${props.value} is not a valid phone number (use a format like 040-1234567)`
        }
    },
})

personSchema.set('toJSON', {
    transform: (document, returned) => {
        returned.id = returned._id.toString()
        delete returned._id
        delete returned.__v
    }
})

module.exports = mongoose.model('Person', personSchema)
