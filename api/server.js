const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const songsRoutes = require("./routes/songs");
const artistsRoutes = require("./routes/artists");
const mongoose = require("mongoose");
mongoose.set('strictQuery', true);
require("./model/db/Artist")
require("./model/db/Song")

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded());
app.use(morgan("dev"));
app.use(cors("*"));

// Routes
app.use('/songs', songsRoutes);
app.use('/artists', artistsRoutes);

const PORT = process.env?.PORT || 3000
const MONGO_URI = process.env?.MONGO_URI || process.exit(1)
mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('>> Connected with MongoDB')
        app.listen(PORT, () => {
            console.log(`>> Server running on port ${PORT}!`);
        })
    })

