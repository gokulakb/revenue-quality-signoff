const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const path = require("path");

const { initializeDatabase } = require("./database");
const qualityRoutes = require("./routes/qualityRoutes");

const app = express();
const PORT = process.env.PORT || 10000;

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

// Serve frontend
app.use(express.static(path.join(__dirname, "public")));

// API routes
app.use("/api", qualityRoutes);

// Health check
app.get("/health", (req, res) => {
    res.json({
        success: true,
        message: "Revenue Quality Dashboard API Running"
    });
});

// 404
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({
        success: false,
        message: err.message
    });
});

(async () => {
    try {
        await initializeDatabase();

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error(err);
    }
})();