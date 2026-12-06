
import { useState } from "react";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const links = [
        ["Home", "#home"],
        ["About", "#about"],
        ["Courses", "#courses"],
        ["Why Us", "#why-us"],
        ["Contact", "#contact"],
    ];

    return (
        <nav className="navbar">
            <a href="#home" className="brand">
                <span className="brand-icon">S</span>
                <span>
                    SkillBridge
                    <small>COMPUTER ACADEMY</small>
                </span>
            </a>

            <button
                type="button"
                className="menu-toggle"
                aria-label="Toggle navigation"
                aria-controls="primary-navigation"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(!menuOpen)}
            >
                ☰
            </button>

            <div id="primary-navigation" className={`nav-links ${menuOpen ? "active" : ""}`}>
                {links.map(([label, href]) => (
                    <a
                        key={label}
                        href={href}
                        onClick={() => setMenuOpen(false)}
                    >
                        {label}
                    </a>
                ))}
                <a href="#contact" className="nav-btn">
                    Enquire Now
                </a>
            </div>
        </nav>
    );
}

export default Navbar;
