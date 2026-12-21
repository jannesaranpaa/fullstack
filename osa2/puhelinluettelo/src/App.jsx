import { useEffect, useState } from 'react'
import { createPerson, deletePerson, readAllPersons } from './api'

const Person = ({ person, refresh }) => {
    return (
        <li>{person.name} {person.phone} <button onClick={async () => {
            if (window.confirm(`Delete person '${person.name}'`)) {
                await deletePerson(person.id)
                refresh()
            }
        }
        }>x</button></li>
    )
}

const PersonList = ({ persons, searchKey, refresh }) => (
    <div>
        <h2>Numbers</h2>
        <ol>
            {persons.filter(p => p.name.toLowerCase().includes(searchKey.toLowerCase())).map(p => <Person person={p} key={p.id} refresh={refresh} />)}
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
    const [persons, setPersons] = useState([])

    async function refresh() {
        const data = await readAllPersons();
        setPersons(data)
    }

    useEffect(() => {
        // Ugly but effects need to be synchronous
        (async () => await refresh())();
    }, [])

    const [newName, setNewName] = useState('')
    const [newPhone, setNewPhone] = useState('')
    const [searchKey, setSearchKey] = useState('')

    function clear() {
        setNewName("")
        setNewPhone("")
    }

    async function handleSubmit(event) {
        event.preventDefault()
        if (persons.find(p => p.name === newName)) {
            clear()
            alert(`The person '${newName}' already exists!`)
            return;
        };

        // Optimistic entry
        setPersons([...persons, { name: newName, phone: newPhone }])

        // Real entry
        await createPerson({ name: newName, phone: newPhone })
        refresh()

        clear()
    }

    return (
        <div>
            <h2>Phonebook</h2>

            <Search searchKey={searchKey} setSearchKey={setSearchKey} />

            <PersonForm handleSubmit={handleSubmit} newName={newName} setNewName={setNewName} newPhone={newPhone} setNewPhone={setNewPhone} />

            <PersonList persons={persons} searchKey={searchKey} refresh={refresh} />

        </div>
    )

}

export default App
