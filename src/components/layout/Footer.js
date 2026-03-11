import Container from "./Container";

export default function Footer() {
    return (
        <footer className="footer">
            <Container>
                <div className="footer-inner">
                    <span>© 2026 Ruin All rights reserved.</span>

                    <div className="footer-links">
                        <a href="https://github.com" target="_blank" rel="noreferrer">
                            GitHub
                        </a>
                        <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                            LinkedIn
                        </a>
                    </div>
                </div>
            </Container>
        </footer>
    );
}