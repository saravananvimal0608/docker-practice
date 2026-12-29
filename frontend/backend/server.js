import express from "express"
import cors from "cors";
import dotenv from "dotenv"

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

let todos = [];
let id = 1;

// Get all todos
app.get("/api/todos", (req, res) => {
    res.json(todos);
});

// Create todo
app.post("/api/todos", (req, res) => {
    const todo = {
        id: id++,
        title: req.body.title,
        completed: false,
    };

    todos.push(todo);

    res.status(201).json(todo);
});

// Update todo
app.put("/api/todos/:id", (req, res) => {
    const todo = todos.find(
        (item) => item.id === Number(req.params.id)
    );

    if (!todo) {
        return res.status(404).json({ message: "Todo not found" });
    }

    todo.completed = req.body.completed;
    todo.title = req.body.title ?? todo.title;

    res.json(todo);
});

// Delete todo
app.delete("/api/todos/:id", (req, res) => {
    todos = todos.filter(
        (item) => item.id !== Number(req.params.id)
    );

    res.json({ message: "Todo deleted successfully" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});