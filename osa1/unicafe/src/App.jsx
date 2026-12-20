import { useState } from 'react'

const Buttons = ({ handlers }) => (
    <div>
        <h2>give feedback</h2>
        <button onClick={handlers.good}>good</button>
        <button onClick={handlers.neutral}>neutral</button>
        <button onClick={handlers.bad}>bad</button>
    </div>
)

const Stats = ({ data }) => {
    const amount = data.good + data.neutral + data.bad
    const total = data.good * 1 + data.bad * (-1)
    const avg = total / amount
    const positive = data.good / amount

    return amount > 0 ? (
        <div>
            <h2>statistics</h2>
            <p>good {data.good}</p>
            <p>neutral {data.neutral}</p>
            <p>bad {data.bad}</p>
            <p>all {amount}</p>
            <p>average {avg}</p>
            <p>positive {positive}</p>
        </div>
    ) : (<p>No feedback given</p>)
}

const App = () => {
    const [good, setGood] = useState(0)
    const [neutral, setNeutral] = useState(0)
    const [bad, setBad] = useState(0)

    const handlers = {
        'good': () => setGood(good + 1),
        'neutral': () => setNeutral(neutral + 1),
        'bad': () => setBad(bad + 1),
    }

    const stats = {
        'good': good,
        'neutral': neutral,
        'bad': bad,
    }

    return (
        <div>
            <Buttons handlers={handlers} />
            <Stats data={stats} />
        </div>
    )
}

export default App
