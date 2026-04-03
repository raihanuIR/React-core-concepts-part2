import { useState } from "react";

export default function Counter() {

    const [count, setCount] = useState(0);
    const handleClick = () => {
        setCount(count + 1);
    }

    const counterstyle = {
        border: '2px solid black',
        padding: '10px',
        borderRadius: '5px',
        width: '176px',
        textAlign: 'center',
        margin: '20px auto'
    }

    return (
        <div style={counterstyle}>
            <h3>Count: {count}</h3>
            <button onClick={handleClick}>Add</button>
        </div>
    );
}