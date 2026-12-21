import { useState } from 'react'

const Person = ({ person }) => {
    return (
        <li>{person.name} {person.phone}</li>
    )
}
const App = () => {
    const [persons, setPersons] = useState([
        { name: 'Arto Hellas', phone: '040-1231244' }
    ])

    const [newName, setNewName] = useState('')
    const [newPhone, setNewPhone] = useState('')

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
            <form onSubmit={handleSubmit}>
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
            <h2>Numbers</h2>
            <ol>
                {persons.map(p => <Person person={p} key={p.name} />)}
            </ol>
        </div>
    )

}

export default App
