
const courses = [
    {
        icon: "🖥️",
        title: "Basic Computer Course",
        description: "Learn computer fundamentals, Windows, typing and internet."
    },
    {
        icon: "📚",
        title: "DCA",
        description: "Diploma in Computer Applications with practical training."
    },
    {
        icon: "🎓",
        title: "ADCA",
        description: "Advanced computer applications and office productivity."
    },
    {
        icon: "📊",
        title: "Tally & Accounting",
        description: "Learn accounting, GST and business financial management."
    },
    {
        icon: "💻",
        title: "Programming",
        description: "Learn C, C++, JavaScript and web development."
    },
    {
        icon: "🌐",
        title: "Web Development",
        description: "Build websites using HTML, CSS, JavaScript and React."
    },
];

function Courses() {
    return (
        <section className="section courses" id="courses">
            <div className="section-heading">
                <span className="section-tag">OUR PROGRAMS</span>
                <h2>Explore Our Courses</h2>
                <p>Develop practical skills for a digital future.</p>
            </div>

            <div className="course-grid">
                {courses.map((course) => (
                    <div className="course-card" key={course.title}>
                        <div className="course-icon">{course.icon}</div>
                        <h3>{course.title}</h3>
                        <p>{course.description}</p>
                        <a href="#contact">Enquire Now →</a>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Courses;
