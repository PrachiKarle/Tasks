var express = require('express');
const app=express();

var url=require('url');
const user=[];
app.get('/',(req,res)=>{
    res.render('form.ejs');
})

app.get('/saveData',(req,res)=>{
    //access urldata
    var urldata=url.parse(req.url,true).query;

    //push it into array object
    user.push(urldata);
   
    //wrap it to send in render method
    const obj={data:user};
    res.render('data.ejs',obj);
})

app.listen(1000,()=>{
    console.log("Server is running on https://localhost:1000");
})