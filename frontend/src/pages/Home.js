import React, { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

const Home = () => {
  const welcomeText = "W E L C O M E".split("");
  const welcomeRef = useRef(null);

  useEffect(() => {
    const welcomeElement = welcomeRef.current;
    const letterElements = welcomeElement.querySelectorAll(".welcome-letter");

    const handleMouseMove = (e) => {
      const rect = welcomeElement.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const width = rect.width;
      const percentage = (x / width) * 100;

      const angle = percentage * 3.6; // Map percentage to 0-360 degrees
      letterElements.forEach((letter) => {
        letter.style.background = `linear-gradient(${angle}deg,rgb(236, 203, 101), #1e90ff,rgb(237, 241, 244))`;
        letter.style.color = "transparent";
        letter.style.webkitBackgroundClip = "text";
        letter.style.backgroundClip = "text";
      });
    };

    const handleMouseLeave = () => {
      letterElements.forEach((letter) => {
        letter.style.background = "none";
        letter.style.color = "white";
        letter.style.webkitBackgroundClip = "initial";
        letter.style.backgroundClip = "initial";
      });
    };

    welcomeElement.addEventListener("mousemove", handleMouseMove);
    welcomeElement.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      welcomeElement.removeEventListener("mousemove", handleMouseMove);
      welcomeElement.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div className="home">
      {/* Header */}
      <header className="header animate-header">
        <img src="/logo.png" alt="Jussur Logo" className="logo" />
        <nav className="nav">
          <Link to="/" className="nav-link active">Home</Link>
          <Link to="/users" className="nav-link">Les inscrits</Link>
          <Link to="/add-user" className="nav-link">Ajouter Inscription</Link>
          <Link to="/dashboard" className="nav-link">Statistiques</Link>
          <Link to="/about" className="nav-link">About us</Link>
        </nav>
      </header>

      {/* Main Content */}
      <main className="main animate-main">
        <h1 className="welcome-text" ref={welcomeRef}>
          {welcomeText.map((letter, index) => (
            <span key={index} className="welcome-letter" style={{ animationDelay: `${index * 0.1}s` }}>
              {letter}
            </span>
          ))}
        </h1>
      </main>

      {/* Footer */}
      <footer className="footer animate-footer">
        <div className="socials">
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
      </footer>
    </div>
  );
};

export default Home;