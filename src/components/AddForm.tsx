
import { useState } from "react";
import type { FormEvent } from "react";

interface AddFormProps {
  onAdd: (name: string) => void;
}

export function AddForm({ onAdd }: AddFormProps) {
  const [name, setName] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onAdd(name);
    setName("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="ชื่ออุปกรณ์"
      />

      <button type="submit">เพิ่ม</button>
    </form>
  );
}
