const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));

app.get("/", (req, res) => {
  res.send("Clinic Management API Running (Local Mode)");
});

app.listen(5000, () =>
  console.log("Server running on port 5000 (LOCAL STORAGE MODE)")
);
