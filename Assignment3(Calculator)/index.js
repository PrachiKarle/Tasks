var express = require("express");
var url = require("url");
const app = express();

app.get("/", (req, res) => {
  res.render("form.ejs");
});


//route for addition
app.get("/add", (req, res) => {
  var urldata = url.parse(req.url, true).query;
  // console.log(urldata);
  var sum = Number(urldata.no1) + Number(urldata.no2);
  res.send(`<h1>Addition of Two Number is ${sum}</h1>`);
});
//route for subtraction
app.get("/sub", (req, res) => {
  var urldata = url.parse(req.url, true).query;
  var sub = urldata.no1 - urldata.no2;
  res.send(`<h1>Substraction of Two Number is ${sub}</h1>`);
});
//route for multiplication
app.get("/mul", (req, res) => {
  var urldata = url.parse(req.url, true).query;
  var mul = urldata.no1 * urldata.no2;
  res.send(`<h1>Multiplication of Two Number is ${mul}</h1>`);
});
//route for divsion
app.get("/div", (req, res) => {
  var urldata = url.parse(req.url, true).query;
  var div = urldata.no1 / urldata.no2;
  res.send(`<h1>Divsion of Two Number is ${div}</h1>`);
});


app.listen(1000, () => {
  console.log("Server is running on http://localhost:1000");
});
