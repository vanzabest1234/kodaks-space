
const express = require("express");
const path = require("path");
const http = require("http");

const app = express();
const server = http.createServer(app);

app.use(express.json({ limit: "1mb" }));

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "online", name: "Kodak's Space" });
});

// Serve website assets
app.use("/assets", express.static(path.join(__dirname, "assets")));

// Serve the main website
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Handle unknown pages
app.use((req, res) => {
  res.status(404).send("Page not found.");
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Kodak's Space is running on port ${PORT}`);
});
