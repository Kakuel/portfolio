export const About = () => {
    return (
        <section id="about">
            <div className="container">
                <div className="section-header">
                    <h2>About Me</h2>
                    <p>
                        A brief overview of who I am and how I work.
                    </p>
                </div>

                <div className="about-cards">
                    <div className="about-card">
                        <h3>Background</h3>
                        <p>
                            I am a frontend developer focused on building
                            clean, maintainable user interfaces with React.
                            I care deeply about structure, readability,
                            and long-term maintainability.
                        </p>
                    </div>

                    <div className="about-card">
                        <h3>Approach</h3>
                        <p>
                            I prefer simple solutions over complex ones.
                            Clear layout, predictable behavior, and
                            intentional UI decisions are the core of my work.
                        </p>
                    </div>

                    <div className="about-card">
                        <h3>Goal</h3>
                        <p>
                            My goal is to grow into a developer who can
                            design systems that are easy to understand,
                            easy to extend, and pleasant to use.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}