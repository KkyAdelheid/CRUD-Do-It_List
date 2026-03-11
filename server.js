const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

let todos = [
 { id:2, text:"Makin API REST", completed:false },
 { id:3, text:"Integrated Frontend & Backend", completed:false },
]

let currentId = 6

app.get("/api/todos", (req,res)=>{

 res.json({
  success:true,
  data:todos
 })

})

app.post("/api/todos",(req,res)=>{

 const {text} = req.body

 const newTodo = {
  id: currentId++,
  text,
  completed:false
 }

 todos.push(newTodo)

 res.json({
  success:true,
  data:newTodo
 })

})

app.delete("/api/todos/:id",(req,res)=>{

 const id = parseInt(req.params.id)

 todos = todos.filter(t=>t.id !== id)

 res.json({
  success:true,
  message:"Todo deleted"
 })

})

app.put("/api/todos/:id",(req,res)=>{

 const id = parseInt(req.params.id)

 const todo = todos.find(t=>t.id === id)

 if(todo){
  todo.completed = !todo.completed
 }

 res.json({
  success:true,
  data:todo
 })

})


app.listen(3000,()=>{
 console.log("The server is running at http://localhost:3000")
})