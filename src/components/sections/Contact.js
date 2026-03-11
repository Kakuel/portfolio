import React from "react";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

const Contact = () => {
    return (
        <section id="contact" className="section">
            <div className="container">

                <h2>Contact</h2>

                <p className="contact-text">
                    Feel free to reach out if you'd like to collaborate or have any questions.
                </p>

                <div className="contact-grid">

                    <a
                        href="mailto:your@email.com"
                        className="contact-card"
                    >
                        <FaEnvelope className="contact-icon" />
                        <span>Email</span>
                    </a>

                    <a
                        href="https://github.com/your-github"
                        target="_blank"
                        rel="noreferrer"
                        className="contact-card"
                    >
                        <FaGithub className="contact-icon" />
                        <span>GitHub</span>
                    </a>

                    <a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noreferrer"
                        className="contact-card"
                    >
                        <FaLinkedin className="contact-icon" />
                        <span>LinkedIn</span>
                    </a>

                </div>

            </div>
        </section>
    );
};

export default Contact;