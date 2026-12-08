// ===== storage.js — chỉ lo đọc/ghi localStorage =====
// Không biết gì về DOM, không giữ state.

// TODO R1: STORAGE_KEY (private, KHÔNG export)
const STORAGE_KEY = "todos";
// TODO R1: export loadTodos() → mảng todos đã lưu
//          chưa lưu gì (getItem trả về null) → [] (dùng ?? thay cho ||)
function loadTodos() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
}
// TODO R1: export saveTodos(todos) → ghi mảng vào localStorage
//          (nhận todos qua THAM SỐ, không đọc biến bên ngoài)
function saveTodos(todos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

export { loadTodos, saveTodos };
