const express=require("express")
const bodyParser=require("body-parser");
const path=require("path")

const app=express();
const port=7008;

//body parser middlewire
app.use(bodyParser.urlencoded({
    extended: true
}));

//server html from
app.get("/home",(req,res)=>{
    res.sendFile(path.join(__dirname,"index.html"));
});

//bmi calculator route
app.post("/calculator",(req,res)=>{
    const weight=parseFloat(req.body.weight); //weight in kg
    const height=parseFloat(req,res.height); //height in cm

    //convert height to metter
    const heightInMeters=height / 100;

    //calculate bmi
    const bmi=weight/(heightInMeters*heightInMeters);

    //send the result back to the user
    res.send("<h1>Your Bmi is ${bmi.toFixed(2)}</h1><p><a herf="/">Go Back</p>");
});

//start server
app.listen(port,()=>{
    console.log("Bmi Calculator is running on http://localhost:${port}");
});