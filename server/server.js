import express from "express";
import cors from "cors";
import fs from "fs";

const app = express();
app.use(cors());
app.use(express.json());

// Load db.json once
const db = JSON.parse(fs.readFileSync("./db.json", "utf-8"));

// --- USERS ---
app.get("/users", (req, res) => {
  res.json(db.users);
});

app.post("/users", (req, res) => {
  const newUser = req.body;
  newUser.id = db.users.length + 1;
  db.users.push(newUser);
  fs.writeFileSync("./db.json", JSON.stringify(db, null, 2));
  res.status(201).json(newUser);
});

// --- QUESTIONS ---
app.get("/questions", (req, res) => {
  res.json(db.questions);
});

// --- RESULTS ---
app.get("/results", (req, res) => {
  res.json(db.results);
});

app.post("/results", (req, res) => {
  const newResult = req.body;
  newResult.id = db.results.length + 1;
  db.results.push(newResult);
  fs.writeFileSync("./db.json", JSON.stringify(db, null, 2));
  res.status(201).json(newResult);
});

//user results
app.get("/userResults",(req,res)=>{
  res.json(db.userResults);
});
app.post("/userResults",(req,res)=>{
  const newUserResult=req.body;

  //assign a new id based on length
  newUserResult.id=db.userResults.length + 1;
  db.userResults.push(newUserResult);
  fs.writeFileSync("./db.json",JSON.stringify(db,null,2));
  res.status(201).json(newUserResult);
});

// --- SERVER START ---
const PORT = 5001;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});