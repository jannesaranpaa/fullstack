import { useState } from 'react'

// Copied from: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random
function getRandomIntInclusive(min, max) {
    const minCeiled = Math.ceil(min);
    const maxFloored = Math.floor(max);
    return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled); // The maximum is inclusive and the minimum is inclusive
}

const Anecdote = ({ text, votes }) => (
    <>
        <p>{text}</p>
        <p>has {votes} votes</p>
    </>
)
const App = () => {
    const anecdotes = [
        'If it hurts, do it more often.',
        'Adding manpower to a late software project makes it later!',
        'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
        'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
        'Premature optimization is the root of all evil.',
        'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
        'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when dianosing patients.',
        'The only way to go fast, is to go well.'
    ]

    const [selected, setSelected] = useState(0)

    const [votes, setVotes] = useState(Array.from({ length: anecdotes.length }, () => 0))

    function vote(idx) {
        const newVotes = [...votes]
        newVotes[idx] = newVotes[idx] + 1
        setVotes(newVotes)
    }

    const highest_idx = votes.indexOf(Math.max(...votes))

    return (
        <div>

            <h2>Anecdote of the day</h2>
            <Anecdote text={anecdotes[selected]} votes={votes[selected]} />
            <button onClick={() => vote(selected)}>vote</button>
            <button onClick={() => setSelected(getRandomIntInclusive(0, anecdotes.length - 1))}>next anecdote</button>

            <h2>Anecdote with most votes</h2>
            <Anecdote text={anecdotes[highest_idx]} votes={votes[highest_idx]} />

        </div>
    )
}

export default App
