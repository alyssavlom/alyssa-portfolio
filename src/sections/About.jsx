import alyssa from '../assets/alyssa.png';

function About() {
    return(
        <section id='about' className='about'>
            <div className='about-content'>
                <div className='about-visual'>
                    <img src={alyssa} alt='Illustrated portrait of Alyssa'/>
                </div>

                <div className='about-text'>
                    <p>01 / A LITTLE ABOUT ME</p>

                    <h2>Curious by nature.
                        Driven by creation.
                    </h2>

                    <p>I'm a computer science student at UNC Charlotte with a passion for 
                        creating detailed, functional digital experiences. I enjoy exploring 
                        new technologies, solving problems, and bringing ideas to life through
                        code! There's something rewarding about turning an idea into a 
                        functional application, and that's what motivates me to keep learning and creating!
                    </p>

                    <div className='about-details'>
                        
                        <div className='about-detail'>
                        <h3>01 - What I do</h3>
                        <p>Building applications and exploring software development.</p>
                        </div>

                        <div className='about-detail'>
                        <h3>02 - What I enjoy</h3>
                        <p>Frontend development, UI design, and bringing ideas to life.</p>
                        </div>

                        <div className='about-detail'>
                        <h3>03 - What drives me</h3>
                        <p>Learning new technologies and seeing people find my applications useful.</p>
                        </div>


                    </div>

                </div>

            </div>
        </section>

    );
}

export default About;