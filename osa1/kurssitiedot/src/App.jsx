const Header = ({ course }) => {
    console.log(course);
    return (
        <h1>{course}</h1>
    )
}

const Part = ({ data }) => {
    return (
        <p>
            {data.name} {data.exercises}
        </p>
    )
}

const Content = ({ parts }) => {
    return (
        <>
            {parts.map(p => (<Part data={p} key={p.name} />))}
        </>
    )
}

const Total = ({ parts }) => {
    const amount = parts.reduce((acc, curr) => acc + curr.exercises, 0)
    return (
        <p>
            Number of exercises {amount}
        </p>
    )
}

const App = () => {
    const course = 'Half Stack application development'
    const part1 = 'Fundamentals of React'
    const exercises1 = 10
    const part2 = 'Using props to pass data'
    const exercises2 = 7
    const part3 = 'State of a component'
    const exercises3 = 14

    const parts = [
        { name: part1, exercises: exercises1 },
        { name: part2, exercises: exercises2 },
        { name: part3, exercises: exercises3 },
    ]

    return (
        <div>
            <Header course={course} />
            <Content parts={parts} />
            <Total parts={parts} />
        </div>
    )
}

export default App
