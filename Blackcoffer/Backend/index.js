const express = require("express");
const app = express();
const exe = require("./db");

app.get("/api/insights", async (req, res) => {
  try {
    let sql = "SELECT * FROM insights WHERE 1=1";
    const params = [];

    if (req.query.end_year) {
      sql += " AND end_year = ?";
      params.push(req.query.end_year);
    }

    if (req.query.topic) {
      sql += " AND topic = ?";
      params.push(req.query.topic);
    }

    if (req.query.sector) {
      sql += " AND sector = ?";
      params.push(req.query.sector);
    }

    if (req.query.region) {
      sql += " AND region = ?";
      params.push(req.query.region);
    }

    if (req.query.pestle) {
      sql += " AND pestle = ?";
      params.push(req.query.pestle);
    }

    if (req.query.source) {
      sql += " AND source = ?";
      params.push(req.query.source);
    }

    if (req.query.swot) {
      sql += " AND swot = ?";
      params.push(req.query.swot);
    }

    if (req.query.country) {
      sql += " AND country = ?";
      params.push(req.query.country);
    }

    if (req.query.city) {
      sql += " AND city = ?";
      params.push(req.query.city);
    }

    const data = await exe(sql, params);
    return res.status(200).json(data);

  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
