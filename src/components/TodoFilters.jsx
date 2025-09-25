// src/components/TodoFilters.jsx
function TodoFilters({ filter, setFilter }) {
  return (
    <div className="todo-filters">
      <button onClick={() => setFilter("all")}>Toutes</button>
      <button onClick={() => setFilter("active")}>Actives</button>
      <button onClick={() => setFilter("done")}>Terminées</button>
    </div>
  );
}

export default TodoFilters;
