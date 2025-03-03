const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const userModel = require("./models/User");

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://localhost:27017/Crud", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("MongoDB Connection Error:", err));

// Get all users
app.get("/", (req, res) => {
  userModel
    .find({})
    .then((users) => res.json(users))
    .catch((err) => res.status(500).json({ error: err.message }));
});

// Get a single user by ID
app.get("/getUser/:id", (req, res) => {
  const { id } = req.params;
  userModel
    .findById(id)
    .then((user) => {
      if (!user) return res.status(404).json({ error: "User not found" });
      res.json(user);
    })
    .catch((err) => res.status(500).json({ error: err.message }));
});

// Update user by ID
app.put("/updateUser/:id", (req, res) => {
  const { id } = req.params;
  userModel
    .findByIdAndUpdate(id, req.body, { new: true }) // `new: true` returns updated user
    .then((updatedUser) => {
      if (!updatedUser) return res.status(404).json({ error: "User not found" });
      res.json(updatedUser);
    })
    .catch((err) => res.status(500).json({ error: err.message }));
});
 app.delete('/deleteUser/:id',(req,res) =>{
  const id = req.params.id;
  userModel.findByIdAndDelete({_id:id})
  .then(res => res.json (res))
  .catch(err =>res.json(err))
 })
// Create a new user
app.post("/createuser", async (req, res) => {
  try {
    const user = await userModel.create(req.body);
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3001, () => {
  console.log("Server is running on port 3001");
});
