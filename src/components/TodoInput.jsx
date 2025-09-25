// src/components/TodoInput.jsx
function TodoInput({ newTask, setNewTask, handleAdd }) {
  return (
    <div>
      <h1>Ma Todo List React</h1>

      <input
        type="text"
        placeholder="Ajouter une nouvelle tâche"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
      />

      <button onClick={handleAdd}>+ Ajouter</button>
    </div>
  );
}

export default TodoInput;
