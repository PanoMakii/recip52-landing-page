import "./Navbar.css";
import logo from "../../assets/icons/recip52-icon-horizontal.svg";

function Navbar() {
return (
    <header className="header">
    <nav className="navbar container">

        {/* Logo */}
        <a href="#home" className="logo">
        <img src={logo} alt="Recip52 Logo" />
        </a>

        {/* Navigation */}
        <ul className="nav-links">
        <li><a href="#features">Features</a></li>
        <li><a href="#how-it-works">How it Works</a></li>
        <li><a href="#testimonials">Testimonials</a></li>
        <li><a href="#contact">Contact</a></li>
        </ul>

        {/* CTA */}
        <a href="#download" className="download-btn">
        Download Now
        </a>

    </nav>
    </header>
);
}

export default Navbar;