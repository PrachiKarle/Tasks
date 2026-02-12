const fs = require("fs");
const exe = require("./db");

const rawData = fs.readFileSync("jsondata.json");
const data = JSON.parse(rawData);

data.forEach(async(item) => {
  const sql = `
    INSERT INTO insights
    (intensity, likelihood, relevance, end_year, start_year, country, city, region, topic, sector, pestle, source, swot)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    item.intensity || null,
    item.likelihood || null,
    item.relevance || null,
    item.end_year || null,
    item.start_year || null,
    item.country || null,
    item.city || null,
    item.region || null,
    item.topic || null,
    item.sector || null,
    item.pestle || null,
    item.source || null,
    item.swot || null,
  ];

  await exe(sql,values);
});

console.log("JSON data imported successfully");
