import express from "express";
import { TODOS } from "./todos.js";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("aaaaa");
});

app.get("/todos", (req, res) => {
  res.json(TODOS);
});

app.get("/todos/:id", (req, res) => {
  const Id = Number(req.params.id);
  const todoId = TODOS.find((todo) => todo.id === Id);
  res.send(todoId);
});

app.post("/todos", (req, res) => {
  const putTodo = req.body;
  const updatedTodo = TODOS.push(putTodo);
  if (!putTodo) {
    res.status(400).send("â");
  } else {
    res.status(201).json(updatedTodo);
  }
});

app.put("/todos-put/:id", (req, res) => {
  const id = Number(req.params.id);
  const updatedTodo = TODOS.find((todo) => todo.id === id);
  updatedTodo.done = !updatedTodo.done;
  const todos = TODOS.map((job) => (job.id === id ? updatedTodo : job));
  res.status(200).json(todos);
});

app.delete("/todos-delete/:id", (req, res) => {
  const id = Number(req.params.id);
  const job = TODOS.filter((todo) => todo.id !== id);
  res.status(201).json(job);
});

app.listen(4000, (error) => {
  if (error) throw error;
  console.log("http://localhost:4000");
});
