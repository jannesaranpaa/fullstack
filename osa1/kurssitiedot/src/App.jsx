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

    const course = {
        name: 'Half Stack application development',

        parts: [
            {
                name: 'Fundamentals of React',
                exercises: 10
            },
            {
                name: 'Using props to pass data',
                exercises: 7
            },
            {
                name: 'State of a component',
                exercises: 14
            }
        ]
    }

    return (
        <div>
            <Header course={course.name} />
            <Content parts={course.parts} />
            <Total parts={course.parts} />
        </div>
    )
}

export default App
