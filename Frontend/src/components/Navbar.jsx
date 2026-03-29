import { Link } from "react-router-dom";
import "../styles/Navbar.css";

export default function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-container">

                <div className="nav-left">
                    <Link to="/" className="nav-link">🏠 Home</Link>

                    <Link to="/upload" className="nav-link">
                        📤 Upload Build
                    </Link>
                   
                </div>

            </div>
        </nav>
    );
}