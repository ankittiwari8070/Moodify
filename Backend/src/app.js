const express = require('express');
const cookieParser = require('cookie-parser');
const authRoutes  = require("./routes/auth.routes")
const songRoutes = require("./routes/song.routes")
const cors  = require("cors")


const app = express();
const allowedOrigins = (process.env.FRONTEND_URL || "http://localhost:5173")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.includes("*") || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        callback(new Error("Not allowed by CORS"));
    },
    credentials:true
}))

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Moodify API is running"
    })
})

app.use("/api/auth",authRoutes)
app.use("/api/songs",songRoutes)

module.exports = app;
