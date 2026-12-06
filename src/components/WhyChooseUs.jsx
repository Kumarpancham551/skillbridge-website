
const benefits = [
    ["🎯", "Practical Learning", "Focus on real-world computer skills."],
    ["👨‍🏫", "Expert Guidance", "Learn with structured instruction."],
    ["🚀", "Career Development", "Build skills for future opportunities."],
    ["🤝", "Student Support", "Get guidance throughout your learning journey."]
];

function WhyChooseUs() {
    return (
        <section className="section why-us" id="why-us">
            <div className="section-heading">
                <span className="section-tag">WHY SKILLBRIDGE</span>
                <h2>Learn More. Achieve More.</h2>
                <p>We focus on knowledge, skills and practical experience.</p>
            </div>

            <div className="benefit-grid">
                {benefits.map(([icon, title, description]) => (
                    <div className="benefit-card" key={title}>
                        <span>{icon}</span>
                        <h3>{title}</h3>
                        <p>{description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default WhyChooseUs;
