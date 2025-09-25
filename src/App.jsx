// src/App.jsx
import { useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoStats from "./components/TodoStats";
import TodoFilters from "./components/TodoFilters";
import TodoList from "./components/TodoList";
import './index.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState("all");

  const handleAdd = () => {
    if (newTask.trim() !== "") {
      setTodos([...todos, { text: newTask.trim(), done: false }]);
      setNewTask("");
    }
  };

  const toggleTask = (index) => {
    const newTodos = [...todos];
    newTodos[index].done = !newTodos[index].done;
    setTodos(newTodos);
  };

  const deleteTask = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const deleteAllTasks = () => {
    setTodos([]);
  };

  const filteredTodos = todos.filter((task) => {
    if (filter === "all") return true;
    if (filter === "active") return !task.done;
    if (filter === "done") return task.done;
    return true;
  });

  return (
    <div className="todo-app">
      <TodoInput newTask={newTask} setNewTask={setNewTask} handleAdd={handleAdd} />
      <TodoStats todos={todos} />
      <TodoFilters filter={filter} setFilter={setFilter} />
      <TodoList todos={filteredTodos} toggleTask={toggleTask} deleteTask={deleteTask} />

      {todos.length > 0 && (
        <button className="delete-all" onClick={deleteAllTasks}>❌ Supprimer tout</button>
      )}
    </div>
  );
}

export default App;
