const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv")
const router = require("./view/user.routes");


const app = express();
dotenv.config();
app.use(express.json());

// // ✅ MongoDB Atlas Connection
// const uri = "mongodb+srv://rahulkumar8604745_db_user:LlaYAH7KNoHEnL2M@cluster0.1ebodgn.mongodb.net/user_management?retryWrites=true&w=majority";

// const clientOptions = {
//   serverApi: { version: '1', strict: true, deprecationErrors: true }
// };

// mongoose.connect(uri, clientOptions)
//   .then(() => console.log("✅ MongoDB Connected"))
//   .catch(err => console.error("❌ MongoDB Connection Error:", err.message));
const URI = process.env.MONGO_URI

mongoose.connect(URI)
.then(() => {
  console.log("✅ MongoDB Compass Connected")
})
.catch((err) => {
  console.log(err.message)
})

// ✅ Routes
app.get("/", (req, res) => {
  res.send("Server Setup!!");
});
app.use(router);

// ✅ Server
const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`🚀 Server is Running on http://localhost:${PORT}`);
});
