// src/components/TodoList.jsx
import TodoItem from "./TodoItem";

function TodoList({ todos, toggleTask, deleteTask }) {
  return (
    <ul>
      {todos.map((todo, index) => (
        <TodoItem
          key={index}
          todo={todo}
          index={index}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />
      ))}
    </ul>
  );
}

export default TodoList;
