import { TypeAnimation } from "react-type-animation"
import profileImg from '../../assets/VK PROFILE IMAGE.jpg'

function Hero(){

  return(

    <section className="hero">

      <div className="hero-container">

        <div className="hero-left">

          <p style={{color:"#3b82f6"}}>
            Available for Opportunities
          </p>

          <h1>
            Vinayak <br/>
            <span>Kumar</span>
          </h1>

          <div className="hero-role">

            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                2000,
                "Android Developer",
                2000,
                "Frontend Engineer",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />

          </div>

          <p className="hero-description">

            Final-year B.Tech CSE student passionate about
            scalable applications, Android development,
            premium UI/UX and modern engineering systems.

          </p>

          <div className="hero-buttons">

            <button className="primary-btn">
              View Projects
            </button>

            <a 
              href="/vinayak-kumar-resume.pdf" 
              download="Vinayak-Kumar-Resume.pdf"
              className="btn-ghost"
              style={{display:'inline-flex', alignItems:'center', gap:'0.5rem'}}
            >
              <i className="fas fa-download"></i> Download Resume
            </a>

          </div>

        </div>

        <div className="hero-right">

          <div className="hero-card">

            <img
              src={profileImg}
              alt="Vinayak Kumar"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center top',
                borderRadius: '24px',
                display: 'block'
              }}
            />

          </div>

        </div>

      </div>

    </section>

  )
}

export default Hero
