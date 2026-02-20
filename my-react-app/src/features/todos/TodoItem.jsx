import { useState } from "react";
import Button from "../../components/Button";


function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  function saveEdit() {
    onEdit(todo.id, text);
    setIsEditing(false);
  }

  return (
    <li>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />

      {isEditing ? (
        <input value={text} onChange={(e) => setText(e.target.value)} />
      ) : (
        <span style={{ textDecoration: todo.completed ? "line-through" : "" }}>
          {todo.text}
        </span>
      )}

      {isEditing ? (
        <Button onClick={saveEdit}>Save</Button>
      ) : (
        <Button onClick={() => setIsEditing(true)}>Edit</Button>
      )}

      <Button onClick={() => onDelete(todo.id)}>❌</Button>
    </li>
  );
}

export default TodoItem;
