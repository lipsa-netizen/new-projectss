const express= require("express");
const app= express();

app.use((req,res,next)=>{ //middleware. all req will hit this
    console.log("middleware hit")
    next()
})

app.get("/",(req,res)=>{
    res.send("hii")
})
app.get("/huiii",(req,res)=>{
    res.send("hii")
})
app.get("/huiaaa",(req,res)=>{
    res.send("hii")
})
app.listen(4010)