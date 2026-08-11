const express=require('express')
const app=express()

const addUser=function(req,res,next){
    req.user="Guest"
    next()
}
app.get("/welcome",addUser,function(req,res){
    res.send(`<h1>Welcome,${req.user}!</h1`)
})
app.listen(3000,function(){
    console.log("Server started and running at port 3000")
})
