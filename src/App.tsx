
import { useState } from "react";
import type { Equipment } from "./types";
import { loadItems, saveItems } from "./data/store";
import {
  listAvailable,
  borrowItem,
  returnItem,
  removeItem,
  addItem,
} from "./domain/borrowRules";
import { EquipmentList } from "./components/EquipmentList";
import { AddForm } from "./components/AddForm";
import { useDocumentTitle } from "./hooks/useDocumentTitle";

export default function App() {
  const [items, setItems] = useState<Equipment[]>(loadItems);
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(true);

  const availableCount = listAvailable(items).length;

  useDocumentTitle(`ว่าง ${availableCount} ชิ้น`);

  function handleBorrow(id: number) {
    try {
      const newItems = borrowItem(items, id, "ก้อง");
      setItems(newItems);
      saveItems(newItems);
      setMessage("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "เกิดข้อผิดพลาด");
    }
  }

  function handleReturn(id: number) {
    try {
      const newItems = returnItem(items, id);
      setItems(newItems);
      saveItems(newItems);
      setMessage("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "เกิดข้อผิดพลาด");
    }
  }

  function handleRemove(id: number) {
    try {
      const newItems = removeItem(items, id);
      setItems(newItems);
      saveItems(newItems);
      setMessage("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "เกิดข้อผิดพลาด");
    }
  }

  function handleAdd(name: string) {
    try {
      const newItems = addItem(items, name);
      setItems(newItems);
      saveItems(newItems);
      setMessage("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "เกิดข้อผิดพลาด");
    }
  }

  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>

      <p>
        มีอุปกรณ์ {items.length} รายการ · ว่าง {availableCount}
      </p>

      <EquipmentList
        items={items}
        onBorrow={handleBorrow}
        onReturn={handleReturn}
        onRemove={handleRemove}
      />

      <button
        type="button"
        onClick={() => setOpen(!open)}
      >
        {open ? "ซ่อนฟอร์ม" : "เปิดฟอร์ม"}
      </button>

      {open && <AddForm onAdd={handleAdd} />}

      <p role="alert">{message}</p>
    </main>
  );
}
