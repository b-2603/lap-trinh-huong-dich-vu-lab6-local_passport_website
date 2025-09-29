const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const passport = require("passport");
const path = require("path");
const authRoutes = require("./routes/auth");

const app = express();

// DB connect
mongoose.connect("mongodb://127.0.0.1:27017/passportAuth")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB connection error:", err));

// Middleware
app.set("view engine", "ejs");
// Đảm bảo đường dẫn tuyệt đối tới thư mục views
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: false }));
app.use(express.json()); // Thêm dòng này để parse JSON
app.use(
  session({
    secret: "mysecret",
    resave: false,
    saveUninitialized: false
  })
);
app.use(passport.initialize());
app.use(passport.session());

require("./config/passport")(passport);

// Routes
app.use("/", authRoutes);

app.listen(3001, () => console.log("Server running on http://localhost:3001"));
