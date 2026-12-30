import nxtdoor from '../assets/nxtdoor.png'
import swagger from '../assets/swagger.png'
import portfolio from '../assets/portfolio.png'

function Projects() {
    return(
        <section id="projects" className="projects">
            <div className="projects-content">
                <p> 02 / PROJECTS</p>

                <h2>A collection of applications I've built.</h2>

                <div className="project-grid">
                    <div className="project-card">
                        <div className="project-image">
                            <img src={nxtdoor} alt='Nxtdoor image'/>
                        </div>
                        <h3>NxtDoor</h3>
                        <p>A full-stack community platform built to help UNC Charlotte students
                             connect, share information, and engage with their local 
                             communities through an intuitive web application.</p>

                        <div className="project-tech">
                        <p>React</p>
                        <p>TypeScript</p>
                        <p>Spring Boot</p>
                        </div>

                        <div className="project-links">
                            <a 
                                href="https://github.com/4155Nxtdoor/NxtDoor"
                                target="_blank"
                                rel="noopener noreferrer"
                                >
                                VIEW CODE ↗
                            </a>
                        </div>
                    </div>

                    <div className="project-card">
                        <div className="project-image">
                            <img src={swagger} alt='Online bidding system image'/>
                        </div>
                        <h3>Online Bidding System</h3>
                        <p>A RESTful API developed to support an online bidding platform, 
                            featuring secure user authentication, role-based access control, 
                            and bidding-related functionality. Built with a focus on data 
                            management, API security, and reliable backend operations.</p>

                        <div className="project-tech">
                        <p>Node.js</p>
                        <p>Express.js</p>
                        <p>PostgreSQL</p>
                        <p>Prisma ORM</p>
                        <p>JWT</p>
                        <p>bcrypt</p>
                        <p>Swagger / OpenAPI</p>
                        </div>

                        <div className="project-links">
                            <a 
                                href="https://github.com/itis-4166-5166-fall-2026/section-051-final-project-alyssavlom"
                                target="_blank"
                                rel="noopener noreferrer"
                                >
                                VIEW CODE ↗
                            </a>
                        </div>
                    </div>

                    <div className="project-card">
                        <div className="project-image">
                            <img src={portfolio} alt='My portfolio page'/>
                        </div>
                        <h3>Portfolio Page</h3>
                        <p>A personal developer portfolio designed and built to showcase my 
                            software development projects, technical skills, and experience. 
                            Features a custom editorial-inspired design, responsive layouts,
                             and reusable React components.</p>

                        <div className="project-tech">
                        <p>React</p>
                        <p>JavaScript</p>
                        <p>HTML5</p>
                        <p>CSS</p>
                        <p>VITE</p>
                        <p>Git and GitHub</p>
                        </div>

                        <div className="project-links">
                            <a 
                                href="https://github.com/itis-4166-5166-fall-2026/section-051-final-project-alyssavlom"
                                target="_blank"
                                rel="noopener noreferrer"
                                >
                                VIEW CODE ↗
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>

    );
}

export default Projects;