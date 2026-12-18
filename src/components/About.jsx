
import aboutImage from "../assets/about.jpg";

function About() {
    return (
        <section className="section about" id="about">
            <div className="about-image">
                <img
                    src={aboutImage}
                    alt="Computer education"
                    width="1000"
                    height="667"
                    loading="lazy"
                />
            </div>

            <div className="about-content">
                <span className="section-tag">ABOUT SKILLBRIDGE</span>

                <h2>
                    Connecting Skills
                    <span> to Success</span>
                </h2>

                <p>
                    SkillBridge Computer Academy is dedicated to
                    providing quality computer education and practical
                    technology skills to students.
                </p>

                <p>
                    Our mission is to bridge the gap between education
                    and employment by helping students develop
                    real-world digital skills.
                </p>

                <ul>
                    <li>✓ Practical computer training</li>
                    <li>✓ Career-oriented courses</li>
                    <li>✓ Student-focused learning</li>
                    <li>✓ Technology-based education</li>
                </ul>

                <a href="#contact" className="btn-primary">
                    Join SkillBridge →
                </a>
            </div>
        </section>
    );
}

export default About;
