import React from "react";

const posts = [
    {
        title: "Understanding React Hooks",
        description: "A simple explanation of useState and useEffect.",
        link: "#"
    },
    {
        title: "MySQL JOIN Guide",
        description: "Understanding INNER JOIN and LEFT JOIN.",
        link: "#"
    }
];

const Blog = () => {
    return (
        <section id="blog" className="section">
            <div className="container">

                <h2>Blog</h2>

                <div className="blog-grid">

                    {posts.map((post, index) => (
                        <div key={index} className="blog-card">

                            <h3>{post.title}</h3>

                            <p>{post.description}</p>

                            <a href={post.link} className="read-more">
                                Read More →
                            </a>

                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
};

export default Blog;