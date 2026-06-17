import React, { useState } from 'react'

export default function HooksPage() {
    // hooks (useState)
    // let count = 0;

    // const [state, setState] = useState(initialValue)
    const [count, setCount] = useState(0);
    const [username, setUsername] = useState("eraasoft");
    const [dark, setDark] = useState(false);
    const [company, setCompanyName] = useState(null)

    const increamentCount = () => {
        setCount(count + 1)
        console.log(count);
    }

    const decreament = () => {
        if (count < 1) {
            alert("not working")
        }
        else {
            setCount(count - 1)
            console.log(count);
        }
    }

    return (
        <>
            <div className={`h-screen ${dark ? "bg-amber-800" : "bg-amber-100"}`}>
                <button className="btn btn-dash btn-error" onClick={() => {
                    setDark(!dark);
                }}>Change Dark</button>
                <div className="flex justify-center">
                    <button className="btn btn-dash btn-warning" onClick={decreament}>-</button>
                    <h2 className="">{count}</h2>
                    <button className="btn btn-dash btn-success" onClick={increamentCount}>+</button>
                </div>

                <input type="text" placeholder="Type here" className="input" onChange={(e) => {
                    setUsername(e.target.value)
                }} />
                <h2>{username}</h2>
            </div>
        </>
    )
}
