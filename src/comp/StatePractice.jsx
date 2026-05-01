import {useState} from "react"
export default function StatePractice(){
    const [counter, setCounter] = useState(0)
    const [isGoingOut, setIsGoingOut] = useState(false)

    function increment(){
        setCounter(c => c + 1)
    }
    function decrement(){
        setCounter(c => c - 1)
    }

    function toggleIsGoingOut(){
        setIsGoingOut(t => !t)
    }

    return (
        <>
        <h1>Click the buttons to add to the counter!</h1>
        <button onClick={decrement}>-1</button>
        <p>{counter}</p>
        <button onClick={increment}>+1</button>
        <br></br>
        <h2>Do I feel like going out tonight?</h2>
        <button onClick={toggleIsGoingOut}>{isGoingOut ? "Yes" : "No"}</button>
        </>
    )
}