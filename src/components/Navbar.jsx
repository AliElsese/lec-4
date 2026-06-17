import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
    return (
        <>
            <div className="flex justify-center items-center">
                <Link to="/products">Products</Link>
                <Link to="/hooks">hooks</Link>
            </div>
        </>
    )
}
