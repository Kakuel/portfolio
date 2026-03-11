import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import Blog from "./components/sections/Blog";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Contact from "./components/sections/Contact";

function App() {
    return (
        <div className="bg-stage">
            <Header />

            <main>
                <Hero />
                <About />
                <Skills />
                <Projects />
                <Blog />
                <Contact />
            </main>

            <Footer />
        </div>
    );
}

export default App;