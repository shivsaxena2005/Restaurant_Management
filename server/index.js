import "dotenv/config";
import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { handleChat } from "./chatCore.js";

// Local dev / traditional Node hosting. On Netlify, netlify/functions/chat.mjs is used instead.
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(express.json({ limit: "10kb" }));

app.post("/api/chat", async (req, res) => {
  const { status, data } = await handleChat(req.body, req.ip);
  res.status(status).json(data);
});

const dist = path.join(__dirname, "../dist");
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get("*", (_req, res) => res.sendFile(path.join(dist, "index.html")));
}
const PORT = process.env.PORT || 8787;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
