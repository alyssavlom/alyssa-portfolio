import lily from '../assets/green-lily.png';

function Hero() {
    return (
        <section id="home" className="hero">
            <div className='hero-content'>
                <div className='hero-text'>

                <div className="hero-eyebrow">
                    <p>SOFTWARE DEVELOPER</p>
                    <span></span>
                </div>

                <h1>Designing and building digital <span>experiences</span> through code.</h1>

                <p> I'm Alyssa, a computer science student at UNC Charlotte who
                    loves turning ideas into functional applications!
                </p>

                <div className="hero-buttons">
                    <a className="primary-button" href="#projects">VIEW PROJECTS</a>
                    <a className= "secondary-button" href="#about">ABOUT ME</a>
                </div>
            </div>

            <div className='hero-visual'>
                <span className='hero-glow'></span>
                    <img src={lily} alt="Translucent sage green glass lily" className="hero-lily"/>
                    
                    <div className="decorative-line horizontal-line"></div>
                    <div className="decorative-line vertical-line"></div>

                <div className="hero-side-text">
                    <span>DEVELOP</span>
                    <span>DESIGN</span>
                    <span>SOLVE</span>
                    <span>ITERATE</span>
                </div>
            </div>

            </div>

        </section>
    );
}

export default Hero