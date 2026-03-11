import Container from "./Container";

export default function Header() {
    return (
        <header className="header">
            <Container>
                <div className="header-inner">
                    <div className="header-logo">
                        Ruin
                    </div>

                    <nav className="header-nav">
                        <a href="#hero">Home</a>
                        <a href="#about">About</a>
                        <a href="#projects">Projects</a>
                        <a href="#contact">Contact</a>
                    </nav>
                </div>
            </Container>
        </header>
    );
}