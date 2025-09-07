const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const schoolRouter = require("./routers/school.router");
const app = express();

// ================== CORS CONFIGURATION ==================
const corsOptions = {
  origin: 'http://localhost:5173', 
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};
app.use(cors(corsOptions)); 

// ================== MIDDLEWARES ==================
app.use(express.json()); 
app.use(cookieParser()); 

// ================== DATABASE CONNECTION ==================
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("MongoDB Atlas Connected Successfully");
  })
  .catch((err) => {
    console.error(" MongoDB Connection Error:", err);
  });

// ================== TEST ROUTE ==================
app.get("/test", (req, res) => {
  res.send({ id: 1, message: "Welcome, it is working" });
});

// ================== ROUTES ==================
app.use("/api/school", schoolRouter);

// ================== START SERVER ==================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("🚀 Server is running at this port =>", PORT);
});
