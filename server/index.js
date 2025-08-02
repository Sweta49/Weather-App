const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());

app.get("/api/weather", async (req, res) => {
    const city = req.query.city;
    const API_KEY = process.env.WEATHER_API_KEY;

    try {
        const response = await axios.get(
            `https://api.weatherapi.com/v1/current.json`,
            {
                params: {
                    key: API_KEY,
                    q: city,
                    aqi: "no"
                }
            }
        );
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch weather" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
