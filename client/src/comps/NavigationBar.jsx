import { Link } from 'react-router'

export default function NavigationBar() {
    return (
        <nav>
            <Link to={"/"}>home page</Link>
            <br />
            <br />
            <Link to={"/AddLauncher"}>add launcher page</Link>
            <br />
            <br />
            <Link to={"/LauncherDetails"}>launcher details page</Link>
        </nav>
    )
}
