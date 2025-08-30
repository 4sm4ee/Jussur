import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AddUser from "./pages/AddUser";
// Import the future pages
import StatsDashboard from "./pages/StatsDashboard";
import UsersList from "./pages/UsersList";
import EditUser from "./pages/EditUser";
import About from "./pages/About";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<UsersList />} />
        <Route path="/add-user" element={<AddUser />} />
        <Route path="/dashboard" element={<StatsDashboard />} />
        <Route path="/edit/:id" element={<EditUser />} />        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;

