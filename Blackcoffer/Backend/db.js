const mysql = require("mysql");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "blackcoffer",
});

var util=require("util");
var exe=util.promisify(db.query).bind(db);

module.exports=exe;