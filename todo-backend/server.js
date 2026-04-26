const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let tasksData = [];

app.get("/todos", (req, res) => {
  res.json(tasksData);
});


app.post("/todos", (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.json({ message: "task required" });
  }

  const newTask = {
    id: Date.now(),
    text: text
  };

  tasksData.push(newTask);
  res.json(newTask);
});


app.delete("/todos/:id", (req, res) => {
  const id = req.params.id;

  tasksData = tasksData.filter((t) => t.id != id);

  res.json({ message: "task deleted" });
});

app.listen(5000, () => {
  console.log("server running on port 5000");
});