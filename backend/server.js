
const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const dotenv = require("dotenv");

dotenv.config();
connectDB();

const userRoutes = require("./routes/userrouter");
const authRoutes = require("./routes/authrouter");
const taskRoutes = require("./routes/taskrouter");

const errormiddleware = require("./middleware/errorhandlingmiddleware");
const limiter = require("./middleware/ratelimitmiddleware");

const app = express();

const allowedorigins = [
    "http://localhost:5173",
    "https://fullstack-i5ym.vercel.app"
];

const corsOptions = {
    origin: function (origin, callback) {
        if (!origin || allowedorigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
};


app.use(cors(corsOptions));
app.use(express.json());


app.get("/api/get", (req, res) => {
    res.status(200).json({
        success: true,
        message: "ok success"
    });
});


app.use(limiter);


app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);


app.use(errormiddleware);


app.listen(5001, () => {
    console.log("Server is running on port 5001");
    console.log("Success");
});
