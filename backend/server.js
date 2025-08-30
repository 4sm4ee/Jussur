const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let db;

async function connectDB() {
  try {
    db = await mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "",
      database: "jussur_db",
    });
    console.log("Connected to MySQL");
  } catch (err) {
    console.error("Database connection failed:", err);
    process.exit(1);
  }
}

connectDB();

// Add User Endpoint
app.post("/add-visitor", async (req, res) => {
  try {
    console.log("Received Data:", req.body);
    const {
      name, cin, birth_date, date_of_inscription, gender, phone, email,
      candidate_type, experience, project_status, language,
      incubation, formation, address
    } = req.body;
    if (candidate_type === "job_seeker" && !project_status) {
      project_status = "No project"; // Assigner une valeur par défaut si NULL
    }
   
    if (!name || !cin || !birth_date || !date_of_inscription || !gender || !phone || !email || !address) {
      return res.status(400).send("Missing required fields");
    }

    // 🔹 Si candidate_type est "job_seeker", on met project_status à NULL
    const finalProjectStatus = candidate_type === "job_seeker" ? null : project_status;

    const sql = `
      INSERT INTO visitors 
      (name, cin, birth_date, date_of_inscription, gender, phone, email, candidate_type, experience, project_status, language, incubation, formation, address) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const [result] = await db.query(sql, [
      name, cin, birth_date, date_of_inscription, gender, phone, email, 
      candidate_type, experience, finalProjectStatus, language, incubation, formation, address
    ]);

    res.status(201).send("Visitor added successfully");
  } catch (err) {
    console.error("Error inserting visitor:", err);
    res.status(500).send("Error adding visitor");
  }
});


// Get all visitors (return all fields)
app.get("/visitors", async (req, res) => {
  try {
    const [results] = await db.query(
      "SELECT id, name, cin, DATE_FORMAT(birth_date, '%Y-%m-%d') AS birth_date, DATE_FORMAT(date_of_inscription, '%Y-%m-%d') AS date_of_inscription, gender, phone, email, candidate_type, experience, project_status, language, incubation, formation, address FROM visitors"
    );
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: "Database error" });
  }
});


// Delete visitor
app.delete("/delete-visitor/:id", async (req, res) => {
  try {
    const [result] = await db.query("DELETE FROM visitors WHERE id = ?", [req.params.id]);
    if (result.affectedRows > 0) {
      res.sendStatus(200);
    } else {
      res.status(404).send("User not found");
    }
  } catch (err) {
    res.status(500).json({ error: "Database error" });
  }
});
//edit user
app.put("/visitors/:id", async (req, res) => {
  const { id } = req.params;
  const { name, email, phone, address, gender, candidate_type, experience, project_status, language, incubation, formation } = req.body;

  try {
    const [result] = await db.query(
      "UPDATE visitors SET name = ?, email = ?, phone = ?, address = ?, gender = ?, candidate_type = ?, experience = ?, project_status = ?, language = ?, incubation = ?, formation = ? WHERE id = ?",
      [name, email, phone, address, gender, candidate_type, experience, project_status, language, incubation, formation, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).send("User not found");
    }

    res.json({ message: "User updated successfully" });
  } catch (err) {
    console.error("Database error:", err);
    res.status(500).send("Error updating user");
  }
});

// get all users
app.get("/visitors/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const [rows] = await db.query("SELECT * FROM visitors WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "Visitor not found" });
    }

    res.json(rows[0]); // Retourne le visiteur trouvé
  } catch (err) {
    console.error("Database error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});
//import from excel 
app.post("/import-visitors", async (req, res) => {
  try {
    const visitors = req.body; // Liste des visiteurs depuis l'Excel
    const values = visitors.map(({ name, cin, birth_date, date_of_inscription, gender, phone, email, candidate_type, experience, address }) => 
      [name, cin, birth_date, date_of_inscription, gender, phone, email, candidate_type, experience, address]
    );

    const sql = "INSERT INTO visitors (name, cin, birth_date, date_of_inscription, gender, phone, email, candidate_type, experience, address) VALUES ?";
    await db.query(sql, [values]);

    res.json({ message: "Import successful" });
  } catch (err) {
    console.error("Error importing visitors:", err);
    res.status(500).json({ message: "Error importing visitors" });
  }
});



// 📊 **Statistiques genre (Hommes / Femmes)**
app.get("/api/gender-stats", async (req, res) => {
  try {
    const [results] = await db.query(
      "SELECT gender, COUNT(*) as count FROM visitors GROUP BY gender"
    );

    const stats = { male: 0, female: 0 };
    results.forEach((row) => {
      if (row.gender.toLowerCase() === "male") stats.male = row.count;
      if (row.gender.toLowerCase() === "female") stats.female = row.count;
    });

    res.json(stats);
  } catch (err) {
    console.error("Database error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});
  // 📊 **Statistiques porteurs de projet (Accompagnés / Identifiés)**
  app.get("/api/project-stats", async (req, res) => {
    try {
      const [results] = await db.query(
        "SELECT project_status, COUNT(*) as count FROM visitors WHERE candidate_type = 'Project Holder' GROUP BY project_status"
      );
  
      const stats = { accompagné: 0, identifié: 0 };
  
      results.forEach((row) => {
        if (row.project_status && typeof row.project_status === "string") {
          const status = row.project_status.toLowerCase();
          if (status === "accompagné") stats.accompagné = row.count;
          if (status === "identifié") stats.identifié = row.count;
        }
      });
  
      res.json(stats);
    } catch (err) {
      console.error("Database error:", err);
      res.status(500).json({ message: "Internal server error" });
    }
  });
  
  
  // 📊 **Statistiques jeunes accompagnés (18-45 ans)**
  app.get("/api/young-accompanied", async (req, res) => {
    try {
      const [between18And30] = await db.query(
        "SELECT COUNT(*) as count FROM visitors WHERE candidate_type = 'Project Holder' AND project_status = 'accompagné' AND TIMESTAMPDIFF(YEAR, birth_date, CURDATE()) BETWEEN 18 AND 30"
      );
  
      const [between30And45] = await db.query(
        "SELECT COUNT(*) as count FROM visitors WHERE candidate_type = 'Project Holder' AND project_status = 'accompagné' AND TIMESTAMPDIFF(YEAR, birth_date, CURDATE()) BETWEEN 31 AND 45"
      );
  
      const [over45] = await db.query(
        "SELECT COUNT(*) as count FROM visitors WHERE candidate_type = 'Project Holder' AND project_status = 'accompagné' AND TIMESTAMPDIFF(YEAR, birth_date, CURDATE()) > 45"
      );
  
      res.json({ 
        between18And30: between18And30[0].count, 
        between30And45: between30And45[0].count, 
        over45: over45[0].count 
      });
  
    } catch (err) {
      console.error("Database error:", err);
      res.status(500).json({ message: "Internal server error" });
    }
  });
  
    // 📊 **Récapitulatif global des réalisations**
    app.get("/api/youth-stats", async (req, res) => {
      try {
        // Nombre total de porteurs de projet identifiés et accompagnés
        const [identifiedProjectHolders] = await db.query(
          "SELECT COUNT(*) as count FROM visitors WHERE candidate_type = 'Project Holder' AND project_status = 'identifié'"
        );
    
        const [accompaniedProjectHolders] = await db.query(
          "SELECT COUNT(*) as count FROM visitors WHERE candidate_type = 'Project Holder' AND project_status = 'accompagné'"
        );
    
        // Nombre de jeunes identifiés
        const [identifiedYouth] = await db.query(
          "SELECT COUNT(*) as count FROM visitors WHERE candidate_type = 'Job Seeker'"
        );
    
        // Nombre de personnes choisissant chaque formation
        const [favs] = await db.query(
          "SELECT COUNT(*) as count FROM visitors WHERE formation = 'FAVS'"
        );
    
        const [education] = await db.query(
          "SELECT COUNT(*) as count FROM visitors WHERE formation = 'education_prescolaire'"
        );
    
        const [codeBarmajati] = await db.query(
          "SELECT COUNT(*) as count FROM visitors WHERE formation = 'code-barmajati'"
        );
    
        // Nombre de personnes choisissant un programme d'incubation
        const [incubation] = await db.query(
          "SELECT COUNT(*) as count FROM visitors WHERE incubation IS NOT NULL AND incubation != ''"
        );
    
        // Nombre de personnes accompagnées
        const [accompanied] = await db.query(
          "SELECT COUNT(*) as count FROM visitors WHERE project_status = 'accompagné'"
        );
    
        // Nombre de personnes choisissant une langue
        const [francais] = await db.query(
          "SELECT COUNT(*) as count FROM visitors WHERE language = 'francais'"
        );
    
        const [anglais] = await db.query(
          "SELECT COUNT(*) as count FROM visitors WHERE language = 'anglais'"
        );
    
        const [allemand] = await db.query(
          "SELECT COUNT(*) as count FROM visitors WHERE language = 'allemand'"
        );
    
        res.json({
          identifiedProjectHolders: identifiedProjectHolders[0].count,
          accompaniedProjectHolders: accompaniedProjectHolders[0].count,
          identifiedYouth: identifiedYouth[0].count,
          favs: favs[0].count,
          education: education[0].count,
          codeBarmajati: codeBarmajati[0].count,
          incubation: incubation[0].count,
          accompanied: accompanied[0].count,
          francais: francais[0].count,
          anglais: anglais[0].count,
          allemand: allemand[0].count,
        });
      } catch (err) {
        console.error("Database error:", err);
        res.status(500).json({ message: "Internal server error" });
      }
    });
    
// Start Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
