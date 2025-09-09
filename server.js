const express = require("express");
const userRoutes = require("./Router/index");
const cors = require("cors");
const connectDB = require("./database");
connectDB();

const app = express();

require("dotenv").config();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true })); 



app.use("/api/v1", userRoutes);

app.use((err, req, res, next) => {
  if (!err) {
    return next();
  }

  if (err.status === undefined) {
    err.status = 500;
  }

  if (err.message === undefined) {
    err.message = "Unable to handle the request";
  }

  return res.status(err.status).json({ error: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server listening at http://localhost:${PORT}/api/v1`);
});
