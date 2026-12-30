
import { useState } from 'react';

const skillCategories = [
    {
        number: '01',
        title: 'Languages',
        label: 'CORE LANGUAGES',
        description: 'Programming languages I use to build applications and solve problems.',
        skills: ['Java', 'JavaScript', 'TypeScript', 'Python', 'C++', 'SQL'],
    },
    {
        number: '02',
        title: 'Frontend Development',
        label: 'CLIENT SIDE',
        description: 'Technologies I use to create responsive and interactive user experiences.',
        skills: ['React', 'HTML', 'CSS', 'Vite'],
    },
    {
        number: '03',
        title: 'Backend Development',
        label: 'SERVER SIDE',
        description: 'Tools and frameworks I use to build APIs and manage application logic.',
        skills: ['Node.js', 'Express.js', 'Spring Boot', 'FastAPI'],
    },
    {
        number: '04',
        title: 'Tools & Technologies',
        label: 'DEVELOPER TOOLKIT',
        description: 'Tools I use throughout development, testing, documentation, and collaboration.',
        skills: ['Git', 'GitHub', 'PostgreSQL', 'Prisma', 'Swagger / OpenAPI', 'VS Code'],
    },
];

function Skills() {
    const [flippedCards, setFlippedCards] = useState([]);

    function toggleCard(number) {
        setFlippedCards(current =>
            current.includes(number)
                ? current.filter(card => card !== number)
                : [...current, number]
        );
    }

    return (
        <section id="skills" className="skills">
            <div className="skills-content">
                <p className="skills-label">03 / MY TOOLKIT</p>

                <h2>
                    Tools of the <span>trade.</span>
                </h2>

                <p className="skills-intro">
                    The technologies and tools behind the things I create.
                </p>

                <div className="skills-grid">
                    {skillCategories.map(category => {
                        const isFlipped = flippedCards.includes(category.number);

                        return (
                            <button
                                type="button"
                                className={`skill-card ${isFlipped ? 'is-flipped' : ''}`}
                                key={category.number}
                                onClick={() => toggleCard(category.number)}
                                aria-pressed={isFlipped}
                                aria-label={`${category.title}: ${isFlipped ? 'show category front' : 'show technologies'}`}
                            >
                                <span className="skill-card-inner">

                                    <span className="skill-card-front">
                                        <span className="skill-card-number">
                                            {category.number} / EXPLORE
                                        </span>

                                        <span className="skill-card-title">
                                            {category.title}
                                        </span>

                                        <span className="skill-card-prompt">
                                            CLICK TO EXPLORE ↗
                                        </span>
                                    </span>

                                    <span className="skill-card-back">
                                        <span className="skill-card-number">
                                            {category.number} / {category.label}
                                        </span>

                                        <span className="skill-card-title">
                                            {category.title}
                                        </span>

                                        <span className="skills-list">
                                            {category.skills.map(skill => (
                                                <span className="skill-pill" key={skill}>
                                                    {skill}
                                                </span>
                                            ))}
                                        </span>

                                        <span className="skill-description">
                                            {category.description}
                                        </span>

                                        <span className="skill-card-prompt">
                                            CLICK TO RETURN ↗
                                        </span>
                                    </span>

                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default Skills;