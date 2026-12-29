
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:5000/api/todos";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  // Get all todos
  const fetchTodos = async () => {
    try {
      const response = await axios.get(API_URL);
      setTodos(response.data);
    } catch (error) {
      console.error("Error fetching todos:", error);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Add todo
  const addTodo = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      await axios.post(API_URL, { title });
      setTitle("");
      fetchTodos();
    } catch (error) {
      console.error("Error adding todo:", error);
    }
  };

  // Toggle todo
  const toggleTodo = async (todo) => {
    try {
      await axios.put(`${API_URL}/${todo.id}`, {
        completed: !todo.completed,
      });

      fetchTodos();
    } catch (error) {
      console.error("Error updating todo:", error);
    }
  };

  // Delete todo
  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchTodos();
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };

  return (
    <div className="container">
      <div className="todo-card">
        <h1>My Todo App</h1>
        <p className="subtitle">Manage your daily tasks</p>

        <form onSubmit={addTodo} className="todo-form">
          <input
            type="text"
            placeholder="Enter your task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <button type="submit">Add</button>
        </form>

        <div className="todo-list">
          {todos.length === 0 ? (
            <p className="empty">No tasks yet. Add your first task!</p>
          ) : (
            todos.map((todo) => (
              <div className="todo-item" key={todo.id}>
                <span
                  className={todo.completed ? "completed" : ""}
                  onClick={() => toggleTodo(todo)}
                >
                  {todo.title}
                </span>

                <button
                  className="delete-btn"
                  onClick={() => deleteTodo(todo.id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>

        <p className="total">
          Total Tasks: {todos.length} | Completed:{" "}
          {todos.filter((todo) => todo.completed).length}
        </p>
      </div>
    </div>
  );
}

export default App;
