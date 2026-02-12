var express = require("express");
const app = express();

var bodyparser = require("body-parser");
app.use(bodyparser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("form.ejs");
});

//route for addition
app.post("/add", (req, res) => {
  //   console.log(req.body);
  var numbers = req.body;
  res.send(
    `<h1>Addition of Two Number is ${
      Number(numbers.no1) + Number(numbers.no2)
    }</h1>`
  );
});
//route for subtraction
app.post("/sub", (req, res) => {
  var numbers = req.body;
  res.send(
    `<h1>Substraction of Two Number is ${numbers.no1 - numbers.no2}}</h1>`
  );
});
//route for multiplication
app.post("/mul", (req, res) => {
  var numbers = req.body;
  res.send(
    `<h1>Multiplication of Two Number is ${numbers.no1 * numbers.no2}}</h1>`
  );
});
//route for divsion
app.post("/div", (req, res) => {
  var numbers = req.body;
  res.send(`<h1>Divsion of Two Number is ${numbers.no1 / numbers.no2}}</h1>`);
});

app.listen(1000, () => {
  console.log("Server is running on http://localhost:1000");
});
