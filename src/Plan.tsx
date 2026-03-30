interface PlanProps {
    name: string;
    age?: number;
    city?: string;
}

function Plan({ name, age=18, city }: PlanProps) {

    return (
        <>
        <ul>
            <li>My name is {name}</li>
            <li>My age is {age}</li>
            <li>{city ? `I live in  ${city}`:'City Not Provided'}</li>
        </ul>
        </>
    )
}

export default Plan