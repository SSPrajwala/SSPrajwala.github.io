import express from "express"
const app = express()
app.listen(8080)
app.get("/",(req,res)=>{
    res.send("Hello again SSP");
});
//request parameter
app.get("/:id",(req,res)=>{
    const id = req.params.id
    res.send(id)
})

app.get("/:id/:name",(req,res)=>{
    const id = req.params.id
    const name = req.params.name
    res.send(id+ "wow"+ name)
})

// app.get("/id/:id",(req,res)=>{
//     const id = req.params.id
//     const name = req.params.name
//     res.send(id+ "wow"+ name)
// })

