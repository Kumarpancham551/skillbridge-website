
import { useState } from "react";

function Contact() {
    const [form, setForm] = useState({
        name: "",
        phone: "",
        course: ""
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        // Replace with your WhatsApp number
        const whatsappNumber = "916202235508";

        const message = `
Hello SkillBridge Computer Academy!

Name: ${form.name}
Phone: ${form.phone}
Interested Course: ${form.course}

I want to know more about admission.
    `;

        const url =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        window.open(url, "_blank", "noopener,noreferrer");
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
                    📧 +91 6202235508
                </div>

                <div className="contact-detail">
                    🌐 www.skillbridgeinfo.in
                </div>

                <div className="contact-detail">
                    📍 Kashmar, Jharkhand
                </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
                <h3>Admission Enquiry</h3>

                <input
                    type="text"
                    name="name"
                    aria-label="Your full name"
                    autoComplete="name"
                    placeholder="Your Full Name"
                    required
                    value={form.name}
                    onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                    }
                />

                <input
                    type="tel"
                    name="phone"
                    aria-label="Mobile number"
                    autoComplete="tel"
                    inputMode="numeric"
                    placeholder="Mobile Number"
                    pattern="[0-9]{10}"
                    maxLength="10"
                    required
                    value={form.phone}
                    onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                    }
                />

                <select
                    name="course"
                    aria-label="Interested course"
                    required
                    value={form.course}
                    onChange={(e) =>
                        setForm({ ...form, course: e.target.value })
                    }
                >
                    <option value="">Select Course</option>
                    <option>DCA</option>
                    <option>ADCA</option>
                    <option>Basic Computer</option>
                    <option>Tally & Accounting</option>
                    <option>Programming</option>
                    <option>Web Development</option>
                </select>

                <button type="submit" className="btn-primary">
                    Submit Enquiry →
                </button>
            </form>
        </section>
    );
}

export default Contact;
