const express= require("express");
const app= express();

function logger(req,res,next){
    console.log("middleware hit")
    next()
}
function logger1(req,res,next){
    console.log("middleware 1 hit")
    next()
}
app.use(logger)
app.use(logger1)
// app.use((req,res,next)=>{ //middleware. all req will hit this
//     console.log("middleware hit")
//     next()
// })


app.get("/",(req,res)=>{
    res.send("hii")
})
app.get("/huiii",(req,res)=>{
    res.send("hii")
})
app.get("/huiaaa",(req,res)=>{
    res.send("hii")
})
app.listen(4020)