const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({ origin: true, credentials: true }));

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    data: [
      { id: "001", name: "Batman" },
      { id: "002", name: "Superman" },
      { id: "003", name: "Robin" },
    ],
  });
});
app.delete("/:id", (req, res) => {
  const id = req.params.id;
  res.status(200).json({
    success: true,
    message: id,
  });
});
app.put("/:id", (req, res) => {
  const id = req.params.id;
  res.status(200).json({
    success: true,
    message: id,
  });
});
app.post("/", (req, res) => {
  res.status(200).json({
    success: true,
  });
});

app.listen(3001, () => {
  console.log(`Server running on port 3001`);
});
