import { site } from "../content/site";
import Button from "../common/Button";

export function Hero() {
    return (
        <section id="hero">
            <div className="container">
                <span>{site.role}</span>

                <h1>
                    Hi, I’m <strong>{site.name}</strong>
                </h1>

                <p>
                    {site.description[0]}
                    <br/>
                    {site.description[1]}
                </p>

                <div>
                    {/* 프로젝트 섹션으로 이동 */}
                    <Button
                        onClick={() =>
                            document
                                .getElementById("projects")
                                ?.scrollIntoView({behavior: "smooth"})
                        }
                    >
                        View Projects
                    </Button>

                    {/* 연락처 안내 */}
                    <Button
                        onClick={() =>
                            window.location.href = "mailto:your@email.com?subject=Hello"
                        }
                    >
                        Contact
                    </Button>
                </div>
            </div>
        </section>
    );
}