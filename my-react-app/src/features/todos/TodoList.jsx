import TodoItem from "./TodoItem";

function TodoList({ todos, ...actions }) {
  if (!todos.length) {
    return <p>No tasks Yet.</p>;
  }

  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} {...actions} />
      ))}
    </ul>
  );
}

export default TodoList;
