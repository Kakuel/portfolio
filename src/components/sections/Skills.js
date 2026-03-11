import React from "react";
import { FaReact, FaPython } from "react-icons/fa";
import { SiMysql } from "react-icons/si";

const skills = [
    {
        name: "React",
        icon: <FaReact />,
    },
    {
        name: "Python",
        icon: <FaPython />,
    },
    {
        name: "MySQL",
        icon: <SiMysql />,
    }
];

const Skills = () => {
    return (
        <section id="skills" className="section">
            <div className="container">
                <h2>Skills</h2>

                <div className="skills-grid">
                    {skills.map((skill, index) => (
                        <div key={index} className="skill-card">
                            <h3 className="skill-title">
                                {skill.icon} {skill.name}
                            </h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;