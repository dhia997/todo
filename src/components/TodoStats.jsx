// src/components/TodoStats.jsx
function TodoStats({ todos }) {
  const total = todos.length;
  const done = todos.filter(t => t.done).length;
  const remaining = total - done;

  return (
    <div className="todo-stats">
      <p>Total: {total}</p>
      <p>Terminées: {done}</p>
      <p>Restantes: {remaining}</p>
    </div>
  );
}

export default TodoStats;
