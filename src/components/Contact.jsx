
import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import { COURSES } from "../data/courses";

const COURSE_OPTIONS = [
    { value: "basic", label: "Basic Computer Course", catalogId: "basic" },
    { value: "dca", label: "DCA (6 months)", price: "₹1,500", catalogId: "dca" },
    { value: "adca", label: "ADCA (12 months)", price: "₹4,500", catalogId: "dca" },
    { value: "tally", label: "Tally & Accounting", catalogId: "tally" },
    { value: "coding", label: "Programming & Web Development", catalogId: "coding" },
    { value: "ai", label: "AI Courses", catalogId: "ai" },
    { value: "school", label: "Classes 6–10 & 11–12", catalogId: "school" },
];

function Contact() {
    const [form, setForm] = useState({
        name: "",
        phone: "",
        course: "",
        price: "",
        timing: "",
    });

    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("");

    const selectedCourse = COURSE_OPTIONS.find((course) => course.value === form.course);
    const availableTimings = selectedCourse
        ? COURSES.find((course) => course.id === selectedCourse.catalogId)?.slots || []
        : [];

    useEffect(() => {
        const handleCourseEnquiry = (event) => {
            const option = COURSE_OPTIONS.find((course) => course.value === event.detail.courseId);
            if (!option) return;

            const course = COURSES.find((item) => item.id === option.catalogId);
            const timing = course?.slots.includes(event.detail.slot) ? event.detail.slot : course?.slots[0] || "";
            setForm((current) => ({
                name: current.name,
                phone: current.phone,
                course: option.value,
                price: option.price || course?.fee || "",
                timing,
            }));
            setStatus("");
        };

        window.addEventListener("skillbridge:course-enquiry", handleCourseEnquiry);
        return () => window.removeEventListener("skillbridge:course-enquiry", handleCourseEnquiry);
    }, []);

    const handleCourseChange = (courseValue) => {
        const option = COURSE_OPTIONS.find((course) => course.value === courseValue);
        const course = COURSES.find((item) => item.id === option?.catalogId);

        setForm((current) => ({
            ...current,
            course: courseValue,
            price: option?.price || course?.fee || "",
            timing: course?.slots[0] || "",
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setStatus("");

        const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey) {
            setStatus("configuration-error");
            setLoading(false);
            return;
        }

        try {
            await emailjs.send(
                serviceId,
                templateId,
                {
                    name: form.name,
                    phone: form.phone,
                    course: selectedCourse?.label || form.course,
                    price: form.price,
                    timing: form.timing,
                },
                {
                    publicKey,
                }
            );

            setStatus("success");
            setForm({
                name: "",
                phone: "",
                course: "",
                price: "",
                timing: "",
            });

        } catch {
            setStatus("error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="section contact" id="contact">

            <div className="contact-info">
                <span className="section-tag">GET IN TOUCH</span>

                <h2>Start Your Learning Journey Today!</h2>

                <p>
                    Have questions about our courses?
                    Contact us for admission details.
                </p>

                <div className="contact-detail">
                    📧 info@skillbridgeinfo.in
                </div>

                <div className="contact-detail">
                    🌐 www.skillbridgeinfo.in
                </div>

                <div className="contact-detail">
                    📍Pashar, Kasmar, Jharkhand
                </div>
            </div>

            <form
                className="contact-form"
                onSubmit={handleSubmit}
            >
                <h3>Admission Enquiry</h3>

                <input
                    type="text"
                    placeholder="Your Full Name"
                    aria-label="Your full name"
                    required
                    value={form.name}
                    onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                    }
                />

                <input
                    type="tel"
                    placeholder="Mobile Number"
                    aria-label="Mobile number"
                    pattern="[0-9]{10}"
                    required
                    value={form.phone}
                    onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                    }
                />

                <select
                    required
                    value={form.course}
                    onChange={(e) => handleCourseChange(e.target.value)}
                >
                    <option value="">Select Course</option>
                    {COURSE_OPTIONS.map((course) => (
                        <option key={course.value} value={course.value}>{course.label}</option>
                    ))}
                </select>

                <input
                    type="text"
                    aria-label="Course price"
                    placeholder="Course Price"
                    value={form.price}
                    readOnly
                />

                <select
                    required
                    value={form.timing}
                    disabled={!form.course}
                    onChange={(e) => setForm({ ...form, timing: e.target.value })}
                >
                    <option value="">Select Batch Timing</option>
                    {availableTimings.map((timing) => (
                        <option key={timing} value={timing}>{timing}</option>
                    ))}
                </select>

                <button
                    type="submit"
                    className="btn-primary"
                    disabled={loading}
                >
                    {loading ? "Sending..." : "Submit Enquiry →"}
                </button>

                {status === "success" && (
                    <p className="success-message" role="status" aria-live="polite">
                        ✓ Enquiry submitted successfully! We will contact you soon.
                    </p>
                )}

                {status === "error" && (
                    <p className="error-message" role="alert" aria-live="assertive">
                        ✗ Unable to send enquiry. Please try again.
                    </p>
                )}

                {status === "configuration-error" && (
                    <p className="error-message" role="alert" aria-live="assertive">
                        ✗ Enquiry service is unavailable. Please contact SkillBridge directly.
                    </p>
                )}

            </form>
        </section>
    );
}

export default Contact;
