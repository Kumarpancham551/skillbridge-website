
const COPYRIGHT_YEAR = new Date().getFullYear();

function Footer() {
    return (
        <footer className="footer">
            <div>
                <h2>SkillBridge</h2>
                <p>Connecting Skills to Success.</p>
            </div>

            <div className="footer-links">
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#courses">Courses</a>
                <a href="#contact">Contact</a>
            </div>

            <p className="copyright">
                © {COPYRIGHT_YEAR} SkillBridge Computer Academy.
                All Rights Reserved.
            </p>

            <p>www.skillbridgeinfo.in</p>
        </footer>
    );
}

export default Footer;
