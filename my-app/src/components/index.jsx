import { useState } from "react"; 
import myimages from "../assets/images.jpeg";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

function Portfolio () {

  const projects = [
    {
      title: "E-Commerce Website",
      desc: "Modern shopping website using React & Node.js",
    },
    {
      title: "Portfolio Website",
      desc: "Creative responsive portfolio with animations",
    },
  
  ];

    const [formData, setFormData] = useState({
    name: "",
    email: "",
    message:"",
  }); 

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      console.log("API Response:", data);

      alert("Data sent successfully!");
    } catch (error) {
      console.log("Error:", error);
    }
  };


  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark custom-nav px-4">
        <div className="container-fluid">
          <a className="navbar-brand logo" href="#"> ASLAM  </a>
          
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li >
                <a className="nav-link" href="#home"> Home </a>
              </li>

              <li >
                <a className="nav-link" href="#about">About </a>   
               </li>

              <li>
                <a className="nav-link" href="#projects"> Projects                
                </a>
              </li>

              <li>
                <a className="nav-link" href="#contact">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 text-section">
              <h1>
                Hi, I'm <span>Aslam</span>
              </h1>

              <h2>React & MERN Stack Developer</h2>

              <p>
                I create modern, responsive and colorful web applications with
                creative UI designs.
              </p>

              <button className="btn custom-btn">Explore More</button>
            </div>

            <div className="col-lg-6 image-section">
              <img src={myimages} alt="aslam" height={500} />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="container">
          <h2 className="section-title">About Me</h2>

          <div className="about-box">
            <p>
              I am a passionate Frontend & MERN Stack Developer who loves
              creating beautiful and interactive websites. I focus on responsive
              design, animations, and user-friendly interfaces.
            </p>

            <div className="skills">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>React</span>
              <span>Bootstrap</span>
              <span>Node.js</span>
              <span>Express.js</span>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="project-section">
        <div className="container">
          <h2 className="section-title">Projects</h2>

          <div className="row">
            {projects.map((item, index) => (
              <div className="col-md-4 mb-4" key={index}>
                <div className="project-card">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <button className="btn project-btn">View Project</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <h2 className="section-title">Contact</h2>

           <form onSubmit={handleSubmit} className="contact-form">
      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        // value={formData.name}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        // value={formData.email}
        onChange={handleChange}
      />
        <textarea placeholder="Message"  onChange={handleChange} ></textarea>


      <button type="submit" className="btn custom-btn">Send</button>

    </form>
          <div className="social-icons">
            <a href="https://github.com/"> <FaGithub /></a>
           
           <a href="https://www.linkedin.com/in/aslamurl/"> <FaLinkedin /></a>

           {/* <a href=""><FaInstagram /></a> */}
            
          </div>
        </div>
      </section>
    </div>
  );
}

export default Portfolio;