require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env.PORT || 5000;
const path = require("path");
const userRoutes = require("./userRoutes");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "PUBLIC")));

app.use("/user", userRoutes);
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "PUBLIC", "index.html"));
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
}

module.exports = app;