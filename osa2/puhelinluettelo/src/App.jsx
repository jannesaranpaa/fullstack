import { useCallback, useEffect, useState } from 'react'
import { createPerson, deletePerson, readAllPersons, updatePerson } from './api'
import { Notification } from './Notification'

const NOTIFICATION_TIMEOUT = 2000;
const ERROR_TIMEOUT = 6000;

const Person = ({ person, onDelete }) => (
    <li>
        {person.name} {person.number} <button onClick={() => onDelete(person)}>x</button>
    </li>
)

const PersonList = ({ persons, searchKey, onDelete }) => (
    <div>
        <h2>Numbers</h2>
        <ol>
            {persons
                .filter(p => p.name.toLowerCase().includes(searchKey.toLowerCase()))
                .map(p => <Person key={p.id} person={p} onDelete={onDelete} />)}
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

const PersonForm = ({ handleSubmit, newName, setNewName, newnumber, setNewnumber }) => {
    return (
        <form onSubmit={handleSubmit}>
            <h2>Add a new</h2>
            <div>
                name: <input type="text" value={newName} onChange={(e) => setNewName(e.target.value)} />
            </div>
            <div>
                number: <input type="tel" value={newnumber} onChange={(e) => setNewnumber(e.target.value)} />
            </div>
            <div>
                <button type="submit">add</button>
            </div>
        </form>
    )
}

const App = () => {
    const [persons, setPersons] = useState([])

    const addNotification = useCallback((text, type) => {
        const id = crypto.randomUUID()
        setNotifications(prev => new Map(prev).set(id, { text, type }))

        setTimeout(() => {
            clearNotification(id)
        }, type === "error" ? ERROR_TIMEOUT : NOTIFICATION_TIMEOUT)
    }, [])

    const attempt = useCallback(async (action, errorMessage, successMessage) => {
        try {
            await action()
            if (successMessage) addNotification(successMessage, "info")
            return true
        } catch (err) {
            console.error(errorMessage, err)
            const reason = err.response?.data?.error
            addNotification(reason ? `${errorMessage}: ${reason}` : errorMessage, "error")
            return false
        }
    }, [addNotification])

    const refresh = useCallback(async () => {
        await attempt(async () => setPersons(await readAllPersons()), "Could not load persons")
    }, [attempt])

    async function handleDelete(person) {
        if (!window.confirm(`Delete person '${person.name}'`)) return
        await attempt(
            () => deletePerson(person.id),
            `Could not delete ${person.name}`,
            `Deleted ${person.name}`
        )
        await refresh()
    }

    useEffect(() => {
        // Ugly but effects need to be synchronous
        (async () => await refresh())();
    }, [refresh])

    const [newName, setNewName] = useState('')
    const [newnumber, setNewnumber] = useState('')
    const [searchKey, setSearchKey] = useState('')

    const [notifications, setNotifications] = useState(new Map());

    function clearNotification(id) {
        setNotifications(prev => {
            const next = new Map(prev)
            next.delete(id)
            return next
        })
    }

    function clear() {
        setNewName("")
        setNewnumber("")
    }

    async function handleSubmit(event) {
        event.preventDefault()

        const found = persons.find(p => p.name === newName)
        if (found && !window.confirm(
            `The person '${newName}' already exists in the numberbook. Replace the old number?`
        )) return

        const person = { ...found, name: newName, number: newnumber }

        // Optimistic update
        setPersons(prev => found
            ? prev.map(p => p.id === found.id ? person : p)
            : [...prev, { ...person, id: crypto.randomUUID() }] // temporary key
        )

        const ok = await attempt(
            () => found ? updatePerson(found.id, person) : createPerson(person),
            `Could not ${found ? "update" : "add"} ${newName}`,
            `${found ? "Updated" : "Added"} ${newName}`
        )

        if (ok) clear()
        await refresh() // sync with server, or roll back on failure
    }

    return (
        <div>
            <h2>numberbook</h2>

            <ul className="NotificationList">
                {Array.from(notifications, ([id, n]) => (
                    <li key={id}>
                        <Notification type={n.type} text={n.text} clear={() => clearNotification(id)} />
                    </li>
                ))}
            </ul>

            <Search searchKey={searchKey} setSearchKey={setSearchKey} />

            <PersonForm handleSubmit={handleSubmit} newName={newName} setNewName={setNewName} newnumber={newnumber} setNewnumber={setNewnumber} />

            <PersonList persons={persons} searchKey={searchKey} onDelete={handleDelete} />

        </div>
    )

}

export default App
