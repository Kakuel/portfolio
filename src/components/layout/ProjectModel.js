export function ProjectModal({ open, children }) {
    if (!open) return null;

    return (
        <div className="project-modal">
            {/* overlay */}
            <div className="project-modal-overlay" />

            {/* modal container */}
            <div className="project-modal-container">

                {/* header */}
                <div className="project-modal-header">
                    <div className="project-modal-title">
                        Project Title
                    </div>
                    <div className="project-modal-close">
                        Close
                    </div>
                </div>

                {/* main content */}
                <div className="project-modal-content">

                    {/* project summary */}
                    <section className="project-modal-section">
                        <h3>Overview</h3>
                        <p>
                            This project focuses on building a web-based application
                            with a strong emphasis on structure, scalability,
                            and user experience.
                        </p>
                    </section>

                    {/* tech stack */}
                    <section className="project-modal-section">
                        <h3>Tech Stack</h3>
                        <ul>
                            <li>React</li>
                            <li>JavaScript (ES6+)</li>
                            <li>HTML / CSS</li>
                        </ul>
                    </section>

                    {/* role */}
                    <section className="project-modal-section">
                        <h3>My Role</h3>
                        <p>
                            Responsible for overall frontend architecture,
                            component design, and UI structure implementation.
                        </p>
                    </section>

                    {/* problem & solution */}
                    <section className="project-modal-section">
                        <h3>Problem & Solution</h3>
                        <p>
                            The main challenge was maintaining a clean structure
                            while avoiding excessive component fragmentation.
                            This was solved by defining clear layout boundaries
                            and reusable patterns.
                        </p>
                    </section>

                    {/* result */}
                    <section className="project-modal-section">
                        <h3>Result</h3>
                        <p>
                            The final outcome is a maintainable and scalable
                            frontend structure that can easily be extended
                            with additional features.
                        </p>
                    </section>

                </div>
            </div>
        </div>
    );
}