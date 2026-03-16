import React, { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import NavigationBar from '../comps/NavigationBar'

export default function HomePage() {
    const [launchers, setLaunchers] = useState([""])
    useEffect(() => {
        axios.get('http://localhost:2077/api/launchers')
            .then((result) => {
                setLaunchers(result.data.launchers)
            })
    }, [])

    return (
        <div>
            <NavigationBar/>
            <h1>all launchers</h1>
            {launchers.map((launcher) => (
                <p key={launcher.id}>{launcher.name}</p>
            ))}
            <hr />
        </div>
    )

}
