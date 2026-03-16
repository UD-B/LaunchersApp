import { useEffect, useState } from 'react'
import NavigationBar from '../comps/NavigationBar'
import axios from 'axios'

export default function AddLauncherPage() {
    const [launchers, setLaunchers] = useState([""])
    const [name, setName] = useState("")
    const [rocketType, setRocketType] = useState("")
    const [latitude, setLatitude] = useState("")
    const [longitude, setLongitude] = useState("")
    const [city, setCity] = useState("")
    useEffect(() => {
        axios.post('http://localhost:2077/api/launchers', {
            name,
            rocketType,
            latitude,
            longitude,
            city,
        })
            .then((result) => {
                setLaunchers(result.data.launchers)
            })
    }, [])
    return (
        <div>
            <NavigationBar />
            <h1>add launcher</h1>
        </div>
    )
}
