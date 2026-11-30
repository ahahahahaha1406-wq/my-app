"use client";
import { useState } from "react";



export default function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div className="counter">
            <h1>My Calculator</h1>
            <p> You clicked {count} times </p>
           <button onClick={() => setCount(count + 5)} >
             +5
           </button>
           <button onClick={() => setCount(count - 5)} >
             -5
           </button>
           <button onClick={() => setCount(count * 5 )} >
             *5
           </button>
           <button onClick={() => setCount(count / 5)} >
             /5
           </button>
        </div>
    );
}