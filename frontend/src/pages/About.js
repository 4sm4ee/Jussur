import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import "./About.css";

const About = () => {
  return (
    <div className="about-container">
      {/* Header */}
      <header className="header animate-header">
        <img src="/logo.png" alt="Jussur Logo" className="logo" />
        <nav className="nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/users" className="nav-link">Les inscrits</Link>
          <Link to="/add-user" className="nav-link">Ajouter Inscription</Link>
          <Link to="/dashboard" className="nav-link">Statistiques</Link>
          <Link to="/about" className="nav-link active">About us</Link>
        </nav>
      </header>

      {/* Main Content */}
      <main className="main animate-main">
        <div className="content">
          <h1>About Jussur</h1>
          <p>
            Jussur is a platform dedicated to empowering young individuals aged 18 to 35 in Skhirate-Témara by fostering employability and entrepreneurship. 
            As part of NOOS S.A., Jussur focuses on providing resources, guidance, and opportunities for job seekers and project holders through training, incubation, and professional development programs.
          </p>

          <h2>Our Mission</h2>
          <p>
            Our mission is to support the economic autonomy of young people by offering programs that enhance their skills, encourage entrepreneurship, and connect them with opportunities. 
            Whether you’re a job seeker or a project holder, Jussur is here to help you build a brighter future.
          </p>

          <h2>Our Programs</h2>
          <div className="programs-list">
            <div className="program-card">
              <span className="program-icon">🌍</span>
              <div className="program-details">
                <h3>Jisr Al Moukawala</h3>
                <p>Support for project holders with business plan development and access to the "Programme Intelaka."</p>
              </div>
            </div>
            <div className="program-card">
              <span className="program-icon">📚</span>
              <div className="program-details">
                <h3>Jisr Al Mihan Wal Hiraf</h3>
                <p>Vocational training programs like Formation Éducation Préscolaire and Auxiliaire de Vie Sociale.</p>
              </div>
            </div>
            <div className="program-card">
              <span className="program-icon">💻</span>
              <div className="program-details">
                <h3>Code Barmajati</h3>
                <p>Coding programs to initiate and advance skills in programming.</p>
              </div>
            </div>
            <div className="program-card">
              <span className="program-icon">👩‍🎓</span>
              <div className="program-details">
                <h3>FAVS</h3>
                <p>Vocational Training Support for young professionals.</p>
              </div>
            </div>
            <div className="program-card">
              <span className="program-icon">🗣️</span>
              <div className="program-details">
                <h3>Language Courses</h3>
                <p>English, French, German, and Spanish courses to enhance communication skills.</p>
              </div>
            </div>
            <div className="program-card">
              <span className="program-icon">🍳</span>
              <div className="program-details">
                <h3>CO-KITCHEN</h3>
                <p>A shared production space for young entrepreneurs in the culinary field to launch micro-enterprises.</p>
              </div>
            </div>
            <div className="program-card">
              <span className="program-icon">🤝</span>
              <div className="program-details">
                <h3>Jisr Atabadoul</h3>
                <p>Co-working and experience-sharing spaces for the Jussur community.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer animate-footer">
        <div className="footer-content">
          <div className="footer-section contact-info">
            <h3>Contact Us</h3>
            <p>
              <FaEnvelope className="footer-icon" /> Email: <a href="mailto:contact@noos.ma">contact@noos.ma</a>
            </p>
            <p>
              <FaPhone className="footer-icon" /> Phone: +212 600 123 456
            </p>
            <p>
              <FaMapMarkerAlt className="footer-icon" /> Address: Hay Enassr, Témara, Rabat-Salé-Kénitra, Morocco
            </p>
          </div>
          <div className="footer-section socials">
            <h3>Follow Us</h3>
            <div className="social-links">
              <a href="https://www.instagram.com/jussurtemara/" target="_blank" rel="noopener noreferrer" className="social-icon">
                <FaInstagram />
              </a>
              <a href="https://web.facebook.com/JussurTemara" target="_blank" rel="noopener noreferrer" className="social-icon">
                <FaFacebook />
              </a>
              <a href="https://mn.linkedin.com/company/jussur" target="_blank" rel="noopener noreferrer" className="social-icon">
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Jussur. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default About;