export const Header = ({ course }) => {
    console.log(course);
    return (
        <h1>{course}</h1>
    )
}

export const Part = ({ data }) => {
    return (
        <p>
            {data.name} {data.exercises}
        </p>
    )
}

export const Content = ({ parts }) => {
    return (
        <>
            {parts.map(p => (<Part data={p} key={p.id} />))}
        </>
    )
}

export const Total = ({ parts }) => {
    const amount = parts.reduce((acc, curr) => acc + curr.exercises, 0)
    return (
        <p>
            <strong>Number of exercises {amount}</strong>
        </p>
    )
}

export const Course = ({ course }) => (
    <div>
        <Header course={course.name} />
        <Content parts={course.parts} />
        <Total parts={course.parts} />
    </div>
)
