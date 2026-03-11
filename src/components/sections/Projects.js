import React, { useState } from "react";
import puki from "../../asset/images/puki.jpg";

const projectsData = [
    {
        name: "Portfolio Website",
        description: "Personal developer portfolio built with React.",
        tech: ["React", "CSS"],
        role: "Designed UI and built React components.",
        detail:
            "This project showcases my skills, projects, and contact information.",
        memo:
            "This was my first React portfolio project where I practiced component structure and layout design.",
        github: "#",
        image: puki
    },
    {
        name: "Task Manager",
        description: "Simple task management application.",
        tech: ["React", "Python", "MySQL"],
        role: "Implemented frontend and basic backend logic.",
        detail:
            "Users can create and manage tasks. Data is stored in MySQL and processed using Python.",
        github: "#",
        image: puki
    },
    {
        name: "Data Dashboard",
        description: "Dashboard for data visualization.",
        tech: ["Python", "MySQL"],
        role: "Processed data and created visual reports.",
        detail:
            "This project focuses on analyzing and visualizing datasets using Python.",
        github: "#",
        image: puki
    }
];

const Projects = () => {
    const [selectedProject, setSelectedProject] = useState(null);

    return (
        <section id="projects" className="section">
            <div className="container">

                <h2>Projects</h2>

                <div className="projects-grid">

                    {projectsData.map((project, index) => (
                        <div key={index} className="project-card">

                            <img
                                src={project.image}
                                alt={project.name}
                                className="project-image"
                            />

                            <div className="project-content">

                                <h3>{project.name}</h3>

                                <p className="project-description">
                                    {project.description}
                                </p>

                                <div className="tech-list">
                                    {project.tech.map((tech, i) => (
                                        <span key={i} className="tech-badge">
                      {tech}
                    </span>
                                    ))}
                                </div>

                                <p className="project-role">
                                    <strong>Role:</strong> {project.role}
                                </p>

                                <div className="project-buttons">

                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="github-btn"
                                    >
                                        GitHub
                                    </a>

                                    <button
                                        className="detail-btn"
                                        onClick={() => setSelectedProject(project)}
                                    >
                                        Detail
                                    </button>

                                </div>

                            </div>

                        </div>
                    ))}

                </div>

                {selectedProject && (
                    <div
                        className="modal-overlay"
                        onClick={() => setSelectedProject(null)}
                    >

                        <div
                            className="modal"
                            onClick={(e) => e.stopPropagation()}
                        >

                            <h3>{selectedProject.name}</h3>

                            <p className="modal-description">
                                {selectedProject.detail}
                            </p>

                            <hr />

                            <div className="modal-tech">
                                <h4>Tech Stack</h4>

                                <div className="tech-list">
                                    {selectedProject.tech.map((tech, index) => (
                                        <span key={index} className="tech-badge">
        {tech}
      </span>
                                    ))}
                                </div>
                            </div>

                            <hr />

                            <div className="modal-memo">
                                <h4>Memo</h4>
                                <p>{selectedProject.memo}</p>
                            </div>

                            <button onClick={() => setSelectedProject(null)}>
                                Close
                            </button>

                        </div>

                    </div>
                )}

            </div>
        </section>
    );
};

export default Projects;