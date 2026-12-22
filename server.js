import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { convert } from "./src/converter.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/convert", (req, res) => {
  const { type, value, from, to } = req.body ?? {};
  try {
    const result = convert(type, value, from, to);
    const rounded = Math.round(result * 10000) / 10000;
    res.json({ result: rounded });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Unit Converter running at http://localhost:${PORT}`);
});
