import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import "./EditUser.css";

const EditUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: "",
    gender: "",
    phone: "",
    email: "",
    address: "",
    candidate_type: "",
    experience: "",
    project_status: "",
    language: "",
    incubation: "",
    formation: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Handle input change
  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  // Fetch user data on mount
  useEffect(() => {
    fetch(`http://localhost:5000/visitors/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Visitor not found");
        }
        return res.json();
      })
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Remove unnecessary fields based on candidate type
    const updatedData = { ...user, address: user.address || "" };

    if (user.candidate_type !== "Project Holder") {
      delete updatedData.project_status;
    }
    if (user.candidate_type !== "Job Seeker") {
      delete updatedData.language;
      delete updatedData.incubation;
      delete updatedData.formation;
    }

    fetch(`http://localhost:5000/visitors/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to update user");
        }
        return response.json();
      })
      .then(() => {
        alert("User updated successfully!");
        navigate("/users");
      })
      .catch((err) => {
        setError(err.message);
      });
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="edit-user">
      {/* Header */}
      <header className="header animate-header">
        <img src="/logo.png" alt="Jussur Logo" className="logo" />
        <nav className="nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/users" className="nav-link active">Les inscrits</Link>
          <Link to="/add-user" className="nav-link">Ajouter Inscription</Link>
          <Link to="/dashboard" className="nav-link">Statistiques</Link>
          <Link to="/about" className="nav-link">About us</Link>
        </nav>
      </header>

      {/* Main Content */}
      <main className="main animate-main">
        <div className="form-container">
          <h2 className="form-title">Modifier les informations</h2>
          <form onSubmit={handleSubmit} className="edit-form">
            <div className="form-group">
              <label>Nom</label>
              <input
                type="text"
                name="name"
                placeholder="Nom"
                value={user.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Genre</label>
              <select name="gender" value={user.gender} onChange={handleChange} required>
                <option value="">Sélectionner le genre</option>
                <option value="male">Homme</option>
                <option value="female">Femme</option>
              </select>
            </div>

            <div className="form-group">
              <label>Téléphone</label>
              <input
                type="text"
                name="phone"
                placeholder="Téléphone"
                value={user.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={user.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Adresse</label>
              <input
                type="text"
                name="address"
                placeholder="Adresse"
                value={user.address || ""}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Type de candidat</label>
              <select name="candidate_type" value={user.candidate_type} onChange={handleChange} required>
                <option value="">Sélectionner le type</option>
                <option value="Job Seeker">Chercheur d'emploi</option>
                <option value="Project Holder">Porteur de projet</option>
              </select>
            </div>

            <div className="form-group">
              <label>Expérience</label>
              <input
                type="text"
                name="experience"
                placeholder="Expérience"
                value={user.experience}
                onChange={handleChange}
              />
            </div>

            {user.candidate_type === "Project Holder" && (
              <div className="form-group">
                <label>Statut du projet</label>
                <select name="project_status" value={user.project_status} onChange={handleChange} required>
                  <option value="">Sélectionner le statut</option>
                  <option value="accompagné">Accompagné</option>
                  <option value="identifié">Identifié</option>
                </select>
              </div>
            )}

            {user.candidate_type === "Job Seeker" && (
              <>
                <div className="form-group">
                  <label>Langue</label>
                  <select name="language" value={user.language} onChange={handleChange} required>
                    <option value="">Sélectionner la langue</option>
                    <option value="francais">Français</option>
                    <option value="anglais">Anglais</option>
                    <option value="allemand">Allemand</option>
                    <option value="espagnol">Espagnol</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Programme d'incubation</label>
                  <select name="incubation" value={user.incubation} onChange={handleChange} required>
                    <option value="">Sélectionner le programme</option>
                    <option value="co-kitchen">Co-kitchen</option>
                    <option value="co-couture">Co-couture</option>
                    <option value="co-studio">Co-studio</option>
                    <option value="nooswork">Nooswork</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Programme de formation</label>
                  <select name="formation" value={user.formation} onChange={handleChange} required>
                    <option value="">Sélectionner la formation</option>
                    <option value="FAVS">FAVS</option>
                    <option value="education_prescolaire">Formation éducation préscolaire</option>
                    <option value="code-barmajati">Code-Barmajati</option>
                  </select>
                </div>
              </>
            )}

            <button type="submit" className="submit-btn">Mettre à jour</button>
          </form>
        </div>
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

export default EditUser;