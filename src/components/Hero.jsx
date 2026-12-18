
import heroTeamImage from "../assets/hero-team.jpg";

function Hero() {
    return (
        <section className="hero" id="home">
            <div className="hero-content">
                <span className="hero-tag">
                    YOUR FUTURE STARTS HERE
                </span>

                <h1>
                    Build Your Skills.
                    <br />
                    <span>Build Your Future.</span>
                </h1>

                <p>
                    Learn computer skills, master technology and
                    prepare yourself for exciting career opportunities
                    with SkillBridge Computer Academy.
                </p>

                <div className="hero-buttons">
                    <a href="#courses" className="btn-primary">
                        Explore Courses →
                    </a>

                    <a href="#contact" className="btn-outline">
                        Contact Us
                    </a>
                </div>

                <div className="hero-stats">
                    <div>
                        <h3>Practical</h3>
                        <p>Learning</p>
                    </div>
                    <div>
                        <h3>Expert</h3>
                        <p>Guidance</p>
                    </div>
                    <div>
                        <h3>Career</h3>
                        <p>Focused</p>
                    </div>
                </div>
            </div>

            <div className="hero-image">
                <img
                    src={heroTeamImage}
                    alt="Students learning together"
                    width="1000"
                    height="667"
                    fetchPriority="high"
                />
                <div className="floating-card">
                    <span>💻</span>
                    <div>
                        <strong>Learn Technology</strong>
                        <p>Shape Your Future</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;
