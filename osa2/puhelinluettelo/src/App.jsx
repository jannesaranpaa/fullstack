import { useState } from 'react'

const Person = ({ person }) => {
    return (
        <li>{person.name} {person.phone}</li>
    )
}

const PersonList = ({ persons, searchKey }) => (
    <div>
        <h2>Numbers</h2>
        <ol>
            {persons.filter(p => p.name.toLowerCase().includes(searchKey.toLowerCase())).map(p => <Person person={p} key={p.name} />)}
        </ol>
    </div>
)

const Search = ({ searchKey, setSearchKey }) => {
    return (
        <div>
            <label>
                filter shown with:
                <input type="search" value={searchKey} onChange={(e) => setSearchKey(e.target.value)} />
            </label>
        </div>
    )
}

const PersonForm = ({ handleSubmit, newName, setNewName, newPhone, setNewPhone }) => {
    return (
        <form onSubmit={handleSubmit}>
            <h2>Add a new</h2>
            <div>
                name: <input type="text" value={newName} onChange={(e) => setNewName(e.target.value)} />
            </div>
            <div>
                number: <input type="tel" value={newPhone} onChange={(e) => setNewPhone(e.target.value)} />
            </div>
            <div>
                <button type="submit">add</button>
            </div>
        </form>
    )
}

const App = () => {
    const [persons, setPersons] = useState([
        { name: 'Arto Hellas', phone: '040-123456' },
        { name: 'Ada Lovelace', phone: '39-44-5323523' },
        { name: 'Dan Abramov', phone: '12-43-234345' },
        { name: 'Mary Poppendieck', phone: '39-23-6423122' }
    ])

    const [newName, setNewName] = useState('')
    const [newPhone, setNewPhone] = useState('')
    const [searchKey, setSearchKey] = useState('')

    function clear() {
        setNewName("")
        setNewPhone("")
    }

    function handleSubmit(event) {
        event.preventDefault()
        if (persons.find(p => p.name === newName)) {
            clear()
            alert(`The person '${newName}' already exists!`)
            return;
        };

        setPersons([...persons, { name: newName, phone: newPhone }])
        clear()
    }

    return (
        <div>
            <h2>Phonebook</h2>

            <Search searchKey={searchKey} setSearchKey={setSearchKey} />

            <PersonForm handleSubmit={handleSubmit} newName={newName} setNewName={setNewName} newPhone={newPhone} setNewPhone={setNewPhone} />

            <PersonList persons={persons} searchKey={searchKey} />

        </div>
    )

}

export default App
