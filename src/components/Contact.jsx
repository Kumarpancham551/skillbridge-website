
import { useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
    const [form, setForm] = useState({
        name: "",
        phone: "",
        course: "",
    });

    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setStatus("");

        try {
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                {
                    from_name: form.name,
                    phone: form.phone,
                    course: form.course,
                },
                {
                    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
                }
            );

            setStatus("success");
            setForm({
                name: "",
                phone: "",
                course: "",
            });

        } catch (error) {
            console.error("EmailJS Error:", error);

            console.log("Error status:", error.status);
            console.log("Error message:", error.text);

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
                    📍Pashar,Kasmar, Jharkhand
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
                    required
                    value={form.name}
                    onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                    }
                />

                <input
                    type="tel"
                    placeholder="Mobile Number"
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
                    onChange={(e) =>
                        setForm({ ...form, course: e.target.value })
                    }
                >
                    <option value="">Select Course</option>
                    <option value="DCA">DCA</option>
                    <option value="ADCA">ADCA</option>
                    <option value="Basic Computer">Basic Computer</option>
                    <option value="Tally & Accounting">
                        Tally & Accounting
                    </option>
                    <option value="Programming">Programming</option>
                    <option value="Web Development">
                        Web Development
                    </option>
                </select>

                <button
                    type="submit"
                    className="btn-primary"
                    disabled={loading}
                >
                    {loading ? "Sending..." : "Submit Enquiry →"}
                </button>

                {status === "success" && (
                    <p className="success-message">
                        ✓ Enquiry submitted successfully! We will contact you soon.
                    </p>
                )}

                {status === "error" && (
                    <p className="error-message">
                        ✗ Unable to send enquiry. Please try again.
                    </p>
                )}

            </form>
        </section>
    );
}

export default Contact;
