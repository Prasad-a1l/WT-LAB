const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// In-memory data (no database)
let results = [];

// Helper function
function calculateTotal(mse, ese) {
  return (mse * 0.3) + (ese * 0.7);
}

// API: Submit Result
app.post("/submit", (req, res) => {
  const { name, subjects } = req.body;

  let totalMarks = 0;

  subjects.forEach(sub => {
    sub.total = calculateTotal(sub.mse, sub.ese);
    totalMarks += sub.total;
  });

  const percentage = totalMarks / subjects.length;

  const result = {
    name,
    subjects,
    percentage: percentage.toFixed(2)
  };

  results.push(result);

  res.json(result);
});

// API: Get all results
app.get("/results", (req, res) => {
  res.json(results);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
