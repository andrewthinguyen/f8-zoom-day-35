import { useState } from "react";
import styles from "./Todo.module.css";

let uniqId = 0;

function Todo() {
  const [inputValue, setInputValue] = useState("");
  const [todos, setTodos] = useState([]);

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setTodos((prev) => [
        ...prev,
        { id: ++uniqId, text: inputValue.trim(), completed: false },
      ]);
      setInputValue("");
    }
  };

  const completedCount = todos.filter((t) => t.completed).length;
  const remainCount = todos.length - completedCount;

  return (
    <div className={styles.page}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          className={styles.input}
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Nhập task mới..."
        />
        <button type="submit" className={styles.addBtn}>
          Thêm
        </button>
      </form>

      <div className={styles.app}>
        <div className={styles.list}>
          {todos.map((todo) => {
            const itemClass = `${styles.item} ${
              todo.completed ? styles.completed : ""
            }`;
            return (
              <div className={itemClass} key={todo.id}>
                <div className={styles.text}>{todo.text}</div>
                <div className={styles.actions}>
                  <label className={styles.checkbox}>
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                    />
                    <span className={styles.checkmark} />
                  </label>
                  <button
                    className={styles.deleteBtn}
                    onClick={() => deleteTodo(todo.id)}
                  >
                    Xoá
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className={styles.statistics}>
          {todos.length === 0 ? (
            <h1 className={styles.empty}>
              Chưa có task nào. Hãy thêm task đầu tiên!
            </h1>
          ) : (
            <div className={styles.statCard}>
              <h2 className={styles.total}>Tổng: {todos.length}</h2>
              <h2 className={styles.done}>Đã hoàn thành: {completedCount}</h2>
              <h2 className={styles.remain}>Còn lại: {remainCount}</h2>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
export default Todo;
