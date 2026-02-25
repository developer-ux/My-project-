import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const PORT = process.env.PORT || 5000;
const API_KEY = process.env.CRICKET_API_KEY;

// Secure API Route
app.get("/api/live-score", async (req, res) => {
    try {

        const response = await axios.get(
            `https://api.cricapi.com/v1/currentMatches?apikey=${API_KEY}&offset=0`
        );

        if(response.data.status !== "success") {
            return res.status(400).json({
                success: false,
                message: "API limit reached or invalid key"
            });
        }

        const match = response.data.data.find(m =>
            m.matchStarted === true &&
            m.matchEnded === false &&
            m.name.toLowerCase().includes("pakistan") &&
            m.name.toLowerCase().includes("england")
        );

        if(!match) {
            return res.json({
                success: false,
                message: "Match not live"
            });
        }

        res.json({
            success: true,
            match: match
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});