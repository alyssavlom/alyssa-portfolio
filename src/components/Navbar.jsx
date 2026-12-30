import '../App.css'

function Navbar(){
    return (
        <nav>
            <a href="#home" className="nav-brand">
                <span className="brand-star">✦</span>
                <h2>ALYSSA LOM</h2>
                <span className="brand-line"></span>
            </a>
            <div className='nav-links'>
                <a href="#about">About</a>
                <a href="#projects">Projects</a>
                <a href="#skills">Skills</a>
                <a href="#certifications">Certifications</a>
                <a href="#resume">Resume</a>
                <a href="#contact">Contact</a>
            </div>
        </nav>
    );
}

export default Navbar