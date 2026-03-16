import { BrowserRouter, Routes, Route, } from 'react-router'
import HomePage from './pages/HomePage'
import AddLauncherPage from './pages/AddLauncherPage'
import LauncherDetailsPage from './pages/LauncherDetailsPage'
function App() {

    return (
        <div>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<HomePage/>}/>
                    <Route path="/AddLauncher" element={<AddLauncherPage/>}/>
                    <Route path="/LauncherDetails" element={<LauncherDetailsPage/>}/>
                </Routes>
            </BrowserRouter>
        </div>
    )
}

export default App
