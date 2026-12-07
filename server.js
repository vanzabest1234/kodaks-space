
const express = require("express");
const path = require("path");
const fs = require("fs");
const http = require("http");

const app = express();
const server = http.createServer(app);

const PORT = process.env.PORT || 3000;
const publicDir = path.join(__dirname, "public");
const indexFile = path.join(publicDir, "index.html");

app.use(express.json({ limit: "1mb" }));

app.get("/health", (req, res) => {
  res.json({ status: "online" });
});

app.get("/", (req, res) => {
  if (!fs.existsSync(indexFile)) {
    return res.status(500).send(
      "Kodak's Space: index.html was not found in the public folder."
    );
  }

  res.sendFile(indexFile);
});

app.use(express.static(publicDir));

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Kodak's Space is running on port ${PORT}`);
});
