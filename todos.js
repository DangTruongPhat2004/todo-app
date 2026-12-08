// ===== todos.js — logic thuần (pure functions) =====
// Mỗi hàm: nhận todos qua tham số → trả về KẾT QUẢ MỚI.
// Không đụng DOM, không đụng localStorage, không sửa mảng/object nhận vào.

// TODO R2: chuyển sang đây + export:
//   addTodo, toggleTodo, removeTodo,
//   getActive, getCompleted, getFilteredTodos
const getActive = (todos) => {
  return todos.filter((t) => !t.done);
};

const getCompleted = (todos) => {
  return todos.filter((t) => t.done);
};

const removeTodo = (todos, id) => {
  return todos.filter((o) => o.id !== id);
};

const toggleTodo = (todos, id) => {
  return todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
};

const addTodo = (todos, text) => {
  const trimmedText = text.trim();
  if (trimmedText === "") return todos;
  const newTodos = [
    ...todos,
    { id: Date.now(), text: trimmedText, done: false },
  ];
  return newTodos;
};

const getFilteredTodos = (todos, filter) => {
  if (filter === "all") return todos;
  if (filter === "active") return getActive(todos);
  if (filter === "completed") return getCompleted(todos);
  return todos;
};
// TODO R2 (nâng cấp): thêm export hasCompleted(todos) → true/false
//                     dùng some (thay cho getCompleted(...).length > 0)
function hasCompleted(todos) {
  return todos.some((todo) => todo.done);
}

export {
  addTodo,
  getActive,
  getCompleted,
  getFilteredTodos,
  hasCompleted,
  removeTodo,
  toggleTodo,
};
