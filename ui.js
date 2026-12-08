// ===== ui.js — vẽ giao diện =====
// Chỉ ĐỌC dữ liệu qua tham số rồi vẽ ra DOM. Không sửa state, không lưu.

import { hasCompleted, getFilteredTodos, getActive } from "./todos.js";

// TODO R3: querySelector các phần tử mà render cần (private, không export)
const count = document.querySelector(".count");
const btns = document.querySelectorAll(".filter-btn");
const list = document.querySelector(".list");
const deleteDoneBtn = document.querySelector(".delete-done");

// TODO R3: export render(todos, filter)
//   - chuyển thân render cũ sang đây
//   - todos và filter đến từ THAM SỐ (module này không thấy biến của main.js)
//   - forEach((todo) => ...) → gỡ { id, text, done } ngay ở tham số callback
//   - dùng hasCompleted(todos) để ẩn/hiện nút "Xóa việc đã xong"
export const render = (todos, filter) => {
  list.textContent = "";
  const filteredTodos = getFilteredTodos(todos, filter);

  btns.forEach((b) => b.classList.remove("selected"));
  count.textContent = `Còn ${getActive(todos).length} việc chưa xong!`;

  const btn = document.querySelector(`[data-filter="${filter}"]`);
  btn.classList.add("selected");

  if (hasCompleted(todos)) {
    deleteDoneBtn.classList.remove("hidden");
  } else {
    deleteDoneBtn.classList.add("hidden");
  }

  filteredTodos.forEach(({ id, text, done }) => {
    const li = document.createElement("li");
    const label = document.createElement("label");
    const checkBox = document.createElement("input");
    const span = document.createElement("span");
    const deleteBtn = document.createElement("button");

    checkBox.type = "checkbox";
    checkBox.classList.add("checkbox");
    checkBox.checked = done;
    if (done) span.classList.add("done");
    span.textContent = text;
    li.dataset.id = id;
    deleteBtn.textContent = "Xóa";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.ariaLabel = `Xóa công việc ${text}`;

    list.append(li);
    li.append(deleteBtn, label);
    label.append(checkBox, span);
  });
};
