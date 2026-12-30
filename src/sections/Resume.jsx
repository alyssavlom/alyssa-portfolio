import resume from '../assets/AlyssaLom-Resume.pdf'

function Resume() {
    return(
        <section id="resume" className="resume">
            <div className='resume-contents'>

                <div className="resume-text">
                    <p>05 / MY EXPERIENCE</p>
                    <h2>The journey so far.</h2>

                    <p>A look into my journey in technology, from the concepts 
                        I've explored to the applications I've brought to life.
                    </p>
                    <a href={resume} target="_blank" rel="noreferrer" className="view-resume">View Resume</a>
                    <a href={resume} download className="download-resume">Download Resume</a>
                </div>

                <div className='resume-preview'>
                    <iframe src={resume} title='Resume'></iframe>

                </div>
            </div>

        </section>

    );
}

export default Resume;