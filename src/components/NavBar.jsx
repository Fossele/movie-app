import { Link } from "react-router-dom";

function NavBar() {
    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/">Movie app</Link>
            </div>
            <div className="navbar-links">
                <Link to="/" className="nav-link">Home Page</Link>
                <Link to="/favorites" className="nav-link">Favorites page</Link>
            </div>
        </nav>
    )
}

export default NavBar;