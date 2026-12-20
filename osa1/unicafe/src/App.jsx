import { useState } from 'react'

const Button = ({ handler, name }) => (
    <button onClick={handler}>{name}</button>
)

const Buttons = ({ handlers }) => (
    <div>
        <h2>give feedback</h2>
        <Button handler={handlers.good} name="good" />
        <Button handler={handlers.neutral} name="neutral" />
        <Button handler={handlers.bad} name="bad" />
    </div>
)

const StatsLine = ({ label, value }) => (
    <tr><td>{label}</td><td>{value}</td></tr>
)

const Stats = ({ data }) => {
    const amount = data.good + data.neutral + data.bad
    const total = data.good * 1 + data.bad * (-1)
    const avg = total / amount
    const positive = data.good / amount

    return amount > 0 ? (
        <div>
            <h2>statistics</h2>

            <table>
                <tbody>
                    <StatsLine label="good" value={data.good} />
                    <StatsLine label="neutral" value={data.neutral} />
                    <StatsLine label="bad" value={data.bad} />
                    <StatsLine label="all" value={amount} />
                    <StatsLine label="average" value={avg.toFixed(1)} />
                    <StatsLine label="positive" value={`${(positive * 100).toFixed(1)} %`} />
                </tbody>
            </table>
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
