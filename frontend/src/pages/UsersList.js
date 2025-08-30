// UserList.js
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import * as XLSX from "xlsx";
import "./UsersList.css";
import { FaSearch } from "react-icons/fa";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");

  useEffect(() => {
    fetch("http://localhost:5000/visitors")
      .then((res) => res.json())
      .then((data) => setUsers(data.map(({ id, ...rest }) => ({ id, ...rest }))));
  }, []);

  const handleExport = () => {
    const worksheet = XLSX.utils.json_to_sheet(users);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Users");
    XLSX.writeFile(workbook, "UserList.xlsx");
  };

  const handleImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet);

      fetch("http://localhost:5000/import-visitors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(jsonData),
      })
        .then((res) => res.json())
        .then(() => {
          alert("Data imported successfully!");
          window.location.reload();
        })
        .catch((err) => console.error("Error importing users:", err));
    };
    reader.readAsArrayBuffer(file);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await fetch(`http://localhost:5000/delete-visitor/${id}`, { method: "DELETE" });
        setUsers(users.filter((user) => user.id !== id));
      } catch (error) {
        console.error("Error deleting user:", error);
      }
    }
  };

  const filteredUsers = users.filter((user) => {
    const matchesSearch = Object.values(user).some((value) =>
      value && value.toString().toLowerCase().includes(search.toLowerCase())
    );

    const matchesFilter =
      filterType === "all" ||
      (filterType === "job_seeker" && user.candidate_type === "Job Seeker") ||
      (filterType === "project_holder" && user.candidate_type === "Project Holder");

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="user-list-container">
      {/* Navigation Bar */}
      <nav className="navbar">
      <Link to="/">
      <img src="/logo.png" alt="Jussur Logo" className="logo" />
      </Link>
      <div className="nav-links">
    
          <Link to="/">Home</Link>
          <Link to="/users" className="active">
            Les Inscrits
          </Link>
          <Link to="/add-user">Ajouter Inscription</Link>
          <Link to="/dashboard">Statistiques</Link>
          <Link to="/about">About us</Link>
        </div>
      </nav>



      {/* Search & Filters */}
      <div className="actions">
      <FaSearch />
        <input
          type="text"
          className="search-bar"
          placeholder="Search users"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="filter-container">
          <label>
            <input
              type="radio"
              value="all"
              checked={filterType === "all"}
              onChange={() => setFilterType("all")}
            />
            Tous
          </label>
          <label>
            <input
              type="radio"
              value="job_seeker"
              checked={filterType === "job_seeker"}
              onChange={() => setFilterType("job_seeker")}
            />
            Job Seeker
          </label>
          <label>
            <input
              type="radio"
              value="project_holder"
              checked={filterType === "project_holder"}
              onChange={() => setFilterType("project_holder")}
            />
            Project Holder
          </label>
        </div>

        <button className="export-btn" onClick={handleExport}> Export to</button>
        <label className="import-label">
          Import from excel
          <input type="file" accept=".xlsx, .xls" onChange={handleImport} hidden />
        </label>
      </div>

      {/* User Table */}
      <div className="table-container">
        <table className="user-table">
          <thead>
            <tr>
              <th>NAME</th>
              <th>CIN</th>
              <th>BIRTH DATE</th>
              <th>ADDRESS</th>
              <th>DATE OF INSCRIPTION</th>
              <th>GENDER</th>
              <th>PHONE</th>
              <th>EMAIL</th>
              <th>CANDIDATE TYPE</th>
              <th>EXPERIENCE</th>
              <th>PROJET STATUS</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user, index) => (
              <tr key={index}>
                <td>{user.name}</td>
                <td>{user.cin}</td>
                <td>{user.birth_date}</td>
                <td>{user.address}</td>
                <td>{user.date_of_inscription}</td>
                <td>{user.gender}</td>
                <td>{user.phone}</td>
                <td>{user.email}</td>
                <td>{user.candidate_type}</td>
                <td>{user.experience}</td>
                <td>{user.project_status}</td>
                <td>
                  <Link to={`/edit/${user.id}`}>
                    <button className="edit-btn">Edit</button>
                  </Link>
                  <button className="delete-btn" onClick={() => handleDelete(user.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserList;