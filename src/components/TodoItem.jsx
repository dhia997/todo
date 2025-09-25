// src/components/TodoItem.jsx
function TodoItem({ todo, index, toggleTask, deleteTask }) {
  return (
    <li>
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => toggleTask(index)}
      />
      <span style={{ textDecoration: todo.done ? "line-through" : "none" }}>
        {todo.text}
      </span>
      <button onClick={() => deleteTask(index)}>🗑</button>
    </li>
  );
}

export default TodoItem;
