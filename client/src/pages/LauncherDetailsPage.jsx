import React, { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import NavigationBar from '../comps/NavigationBar'

export default function Page() {
    const [launchers, setLaunchers] = useState([""])
    useEffect(() => {
        axios.get('http://localhost:2077/api/launchers')
            .then((result) => {
                setLaunchers(result.data.launchers)
            })
    }, [])

    return (
        <div>
            <NavigationBar />
            <h1>all launchers with details</h1>
            <p>"id" "name" "rocket type" "latitude" "longitude" "city"</p>
            {launchers.map((launcher) => (
                <li className="launchers-table" key={launcher.id}>
                    "{launcher.id}"
                    "{launcher.name}"
                    "{launcher.rocketType}"
                    "{launcher.latitude}"
                    "{launcher.longitude}"
                    "{launcher.city}"
                </li>
            ))}
            <hr />
        </div>
    )

}
