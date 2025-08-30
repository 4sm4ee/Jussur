// AddUser.js
import React, { useState } from "react";
import "./AddUser.css"; // Import the CSS file

const AddUser = () => {
  const [formData, setFormData] = useState({
    name: "",
    cin: "",
    date_of_inscription: "",
    gender: "",
    phone: "",
    email: "",
    candidate_type: "",
    experience: "",
    project_status: "",
    language: "",
    incubation: "",
    formation: "",
    birth_date: "",
    address: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch("http://localhost:5000/add-visitor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      alert("User added successfully!");
      setFormData({
        name: "",
        cin: "",
        date_of_inscription: "",
        gender: "",
        phone: "",
        email: "",
        candidate_type: "",
        experience: "",
        project_status: "",
        language: "",
        incubation: "",
        formation: "",
        birth_date: "",
        address: "",
      });
    } else {
      alert("Error adding user.");
    }
  };

  return (
    <div className="container">
      {/* Navigation Bar */}
      <nav className="navbar">
              <img src="/logo.png" alt="Jussur Logo" className="logo" />
             <div className="nav-links">
          <a href="/">Home</a>
          <a href="/users">Les Inscrits</a>
          <a href="add-user" className="active">
            Ajouter Inscription
          </a>
          <a href="/dashboard">Statistiques</a>
          <a href="/about">About us</a>
        </div>
      </nav>

      {/* Form Container */}
      <div className="form-container">
        <h2>Personal Information</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name :</label>
            <input
              type="text"
              name="name"
              placeholder="Nom et Prenom"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>CIN :</label>
            <input
              type="text"
              name="cin"
              value={formData.cin}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Date de Naissance :</label>
            <input
              type="date"
              name="birth_date"
              value={formData.birth_date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Full Address :</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Date d'inscription :</label>
            <input
              type="date"
              name="date_of_inscription"
              value={formData.date_of_inscription}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Num Tél :</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Gender :</label>
            <select name="gender" value={formData.gender} onChange={handleChange} required>
              <option value="">(Male/Female)</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>

          <div className="form-group">
            <label>Email :</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              
            />
          </div>

          <div className="form-group">
            <label>Type de Candidat :</label>
            <select
              name="candidate_type"
              value={formData.candidate_type}
              onChange={handleChange}
              required
            >
              <option value="">(Emploiabilité/ESS/entrepreneriat)</option>
              <option value="Job Seeker">Emploiabilité/ESS</option>
              <option value="Project Holder">Entrepreneuriat</option>
            </select>
            </div>
          <div className="form-group">
              <label>Expérience</label>
              <input
                type="text"
                name="experience"
                placeholder="Expérience"
                value={formData.experience}
                onChange={handleChange}
              />
            </div>

          {formData.candidate_type === "Job Seeker" && (
            <>
              <div className="form-group">
                <label>Langues :</label>
                <select
                  name="language"
                  value={formData.language}
                  onChange={handleChange}
                  required
                >
                  <option value="">Français/Anglais/Allemand/Espagnol</option>
                  <option value="francais">Français</option>
                  <option value="anglais">Anglais</option>
                  <option value="allemand">Allemand</option>
                  <option value="espagnol">Espagnol</option>
                </select>
              </div>

              <div className="form-group">
                <label>Jisr Al tabadul et incubation :</label>
                <select
                  name="incubation"
                  value={formData.incubation}
                  onChange={handleChange}
                  required
                >
                  <option value="">CO-Kitchen/CO-couture/CO-studio/nooswork</option>
                  <option value="co-kitchen">CO-Kitchen</option>
                  <option value="co-couture">CO-couture</option>
                  <option value="co-studio">CO-studio</option>
                  <option value="nooswork">nooswork</option>
                </select>
              </div>

              <div className="form-group">
                <label>Jisr al Mihan wal Hiraf :</label>
                <select
                  name="formation"
                  value={formData.formation}
                  onChange={handleChange}
                  required
                >
                  <option value="">
                    FAVS/Formation éducation préscolaire/Code-Barmajati
                  </option>
                  <option value="FAVS">FAVS</option>
                  <option value="education_prescolaire">
                    Formation éducation préscolaire
                  </option>
                  <option value="code-barmajati">Code-Barmajati</option>
                </select>
              </div>
            </>
          )}

          {formData.candidate_type === "Project Holder" && (
            <div className="form-group">
              <label>Statut du Projet :</label>
              <select
                name="project_status"
                value={formData.project_status}
                onChange={handleChange}
                required
              >
                <option value="">Select Project Status</option>
                <option value="identifié">Identifié</option>
                <option value="accompagné">Accompagné</option>
              </select>
            </div>
          )}

          <button type="submit">Add User</button>
        </form>
      </div>
    </div>
  );
};

export default AddUser;