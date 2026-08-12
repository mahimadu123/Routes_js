const express=require('express')
const app=express()
app.use(express.json())
app.get("/orders",(req,res)=>{
    res.send("Here is the list of all orders.");
})
app.post("/order",(req,res)=>{
    res.send("A new order has been created.");
})
app.get("/users",(req,res)=>{
    res.send("Here is the list of all users.");
})
app.post("/users",(req,res)=>{
    res.send("A new user has been added.");
})
app.all('/*splat',(req,res)=>{
    res.status(404).send("<h1>404-page not found</h1>")
})

app.listen(3000,function(){
    console.log("Server is running on http://localhost:3000");
})