import { useState } from "react";
import Button from "../../components/Button";
import Input from "../../components/Input";


function TodoForm({ onAdd }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;

    onAdd(text);
    setText("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a task..."
      />
      <Button type="submit">Add</Button>
    </form>
  );
}

export default TodoForm;
